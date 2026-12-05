"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabase } from "../supabase/env";
import { supabaseServer } from "../supabase/server";
import { youtubeId } from "../youtube";
import { requireAdmin } from "./auth";
import { getResource, type Field } from "./resources";

export type AdminState = { error?: string; ok?: string };

export async function signIn(_: AdminState, f: FormData): Promise<AdminState> {
  if (!hasSupabase) return { error: "Supabase 가 아직 연결되지 않았습니다. 설치 안내서를 따라 연결해 주세요." };
  const db = await supabaseServer();
  const { error } = await db.auth.signInWithPassword({ email: String(f.get("email") || "").trim(), password: String(f.get("password") || "") });
  if (error) {
    const m = (error.message || "").toLowerCase();
    if (m.includes("not confirmed")) return { error: "이메일 인증이 안 된 계정입니다. Supabase > Authentication > Users 에서 이 계정을 지우고, Add user 때 'Auto Confirm User' 를 체크해서 다시 만들어 주세요." };
    if (m.includes("invalid login") || m.includes("invalid credentials")) return { error: "이메일 또는 비밀번호가 맞지 않습니다. (Supabase 에서 만든 계정과 같은지 확인해 주세요)" };
    if (m.includes("email logins are disabled") || m.includes("provider")) return { error: "Supabase 에서 이메일 로그인이 꺼져 있습니다. Authentication > Sign In / Providers > Email 을 켜 주세요." };
    return { error: "로그인하지 못했습니다: " + error.message + " (Netlify 의 Supabase 주소와 키가 맞는지 확인해 주세요)" };
  }
  redirect("/admin");
}

export async function signOut() {
  const db = await supabaseServer();
  await db.auth.signOut();
  redirect("/admin/login");
}

type DB = Awaited<ReturnType<typeof supabaseServer>>;

async function uploadFile(db: DB, folder: string, file: File): Promise<string> {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type || "image/jpeg", upsert: false });
  if (error) throw new Error("사진을 올리지 못했습니다: " + error.message);
  return db.storage.from("media").getPublicUrl(path).data.publicUrl;
}

const isFile = (v: FormDataEntryValue | null): v is File => typeof v === "object" && v !== null && "size" in v && (v as File).size > 0;

async function readField(db: DB, key: string, field: Field, f: FormData): Promise<unknown> {
  const raw = f.get(field.name);
  switch (field.type) {
    case "readonly": return undefined;
    case "bool": return f.get(field.name) === "on";
    case "number": { const s = String(raw ?? "").trim(); return s === "" ? null : Number(s); }
    case "date": { const s = String(raw ?? "").trim(); return s || null; }
    case "relation": { const s = String(raw ?? "").trim(); return s || null; }
    case "youtube": {
      const s = String(raw ?? "").trim();
      if (!s) return null;
      if (!youtubeId(s)) throw new Error(`'${field.label}'에 올바른 유튜브 주소를 넣어 주세요.`);
      return s;
    }
    case "image": {
      const file = f.get(field.name + "__file");
      if (isFile(file)) return uploadFile(db, key, file);
      if (f.get(field.name + "__remove") === "on") return null;
      const s = String(raw ?? "").trim();
      return s || null;
    }
    case "images": {
      const keep = f.getAll(field.name + "__keep").map(String);
      const added: string[] = [];
      for (const file of f.getAll(field.name + "__files")) if (isFile(file)) added.push(await uploadFile(db, key, file));
      return [...keep, ...added];
    }
    default: { const s = String(raw ?? "").trim(); return s === "" ? null : s; }
  }
}

export async function saveRecord(key: string, id: string | null, _: AdminState, f: FormData): Promise<AdminState> {
  const { db } = await requireAdmin();
  const res = getResource(key);
  if (!res) return { error: "알 수 없는 항목입니다." };
  const row: Record<string, unknown> = { ...(res.fixed ?? {}) };
  try {
    for (const field of res.fields) {
      const v = await readField(db, key, field, f);
      if (v === undefined) continue;
      if (field.required && (v === null || v === "")) return { error: `'${field.label}'을(를) 입력해 주세요.` };
      row[field.name] = v;
    }
  } catch (e) {
    return { error: (e as Error).message };
  }
  const q = id ? db.from(res.table).update(row).eq("id", id).select("id").single() : db.from(res.table).insert(row).select("id").single();
  const { data, error } = await q;
  if (error) return { error: "저장하지 못했습니다: " + error.message };
  revalidatePath("/", "layout");
  if (!id) redirect(`/admin/${key}/${data.id}?saved=1`);
  return { ok: "저장했습니다." };
}

export async function deleteRecord(key: string, id: string) {
  const { db } = await requireAdmin();
  const res = getResource(key);
  if (!res) return;
  await db.from(res.table).delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?deleted=1`);
}

export async function setStatus(key: string, id: string, status: string) {
  const { db } = await requireAdmin();
  const res = getResource(key);
  if (!res) return;
  await db.from(res.table).update({ status }).eq("id", id);
  revalidatePath(`/admin/${key}`);
}

export async function addAlbumItems(albumId: string, _: AdminState, f: FormData): Promise<AdminState> {
  const { db } = await requireAdmin();
  const { count } = await db.from("album_items").select("id", { count: "exact", head: true }).eq("album_id", albumId);
  let sort = (count ?? 0) + 1;
  const rows: Record<string, unknown>[] = [];
  try {
    for (const file of f.getAll("photos")) if (isFile(file)) rows.push({ album_id: albumId, image_url: await uploadFile(db, "albums", file), sort: sort++ });
  } catch (e) { return { error: (e as Error).message }; }
  const yt = String(f.get("youtube_url") || "").trim();
  if (yt) {
    if (!youtubeId(yt)) return { error: "올바른 유튜브 주소를 넣어 주세요." };
    rows.push({ album_id: albumId, youtube_url: yt, caption: String(f.get("caption") || "").trim() || null, sort: sort++ });
  }
  if (!rows.length) return { error: "올릴 사진을 고르거나 유튜브 주소를 넣어 주세요." };
  const { error } = await db.from("album_items").insert(rows);
  if (error) return { error: "저장하지 못했습니다: " + error.message };
  const { data: album } = await db.from("albums").select("cover_url").eq("id", albumId).single();
  const firstPhoto = rows.find((r) => r.image_url)?.image_url;
  if (album && !album.cover_url && firstPhoto) await db.from("albums").update({ cover_url: firstPhoto }).eq("id", albumId);
  revalidatePath("/", "layout");
  return { ok: `${rows.length}개를 올렸습니다.` };
}

export async function deleteAlbumItem(albumId: string, itemId: string) {
  const { db } = await requireAdmin();
  await db.from("album_items").delete().eq("id", itemId).eq("album_id", albumId);
  revalidatePath("/", "layout");
}
