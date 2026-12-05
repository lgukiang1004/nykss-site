"use server";
import { revalidatePath } from "next/cache";
import { hasSupabase } from "./supabase/env";
import { supabasePublic } from "./supabase/server";
import { youtubeId } from "./youtube";

export type FormState = { ok?: boolean; error?: string; message?: string };

const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? "").trim().slice(0, max);
const phoneOk = (p: string) => p.replace(/\D/g, "").length >= 7;

function guard(f: FormData): string | null {
  if (str(f, "website")) return "잘못된 요청입니다."; // 스팸 방지용 숨은 칸
  if (!hasSupabase) return "아직 데이터베이스가 연결되지 않아 신청을 받을 수 없습니다. 전화로 문의해 주세요.";
  return null;
}

export async function submitEnrollment(_: FormState, f: FormData): Promise<FormState> {
  const g = guard(f); if (g) return { error: g };
  const name = str(f, "name", 80), phone = str(f, "phone", 40);
  if (!name || !phoneOk(phone)) return { error: "이름과 전화번호를 정확히 적어 주세요." };
  const session = str(f, "session_pick", 80) || str(f, "session_id", 80);
  let label = str(f, "session_label", 200);
  try { const map = JSON.parse(str(f, "session_map", 5000) || "[]") as { id: string; label: string }[]; label = map.find((m) => m.id === session)?.label || label; } catch { /* 무시 */ }
  const { error } = await supabasePublic().from("enrollments").insert({
    session_id: /^[0-9a-f-]{36}$/.test(session) ? session : null,
    session_label: label || "미정 (전화 안내 희망)",
    name, phone,
    email: str(f, "email", 120) || null,
    church: str(f, "church", 120) || null,
    message: str(f, "message") || null,
  });
  if (error) return { error: "신청을 저장하지 못했습니다. 잠시 후 다시 시도하시거나 전화로 문의해 주세요." };
  return { ok: true, message: `${name}님, 수강 신청이 접수되었습니다. 확인 후 ${phone} 번호로 연락드리겠습니다.` };
}

export async function submitConsultation(_: FormState, f: FormData): Promise<FormState> {
  const g = guard(f); if (g) return { error: g };
  const name = str(f, "name", 80), phone = str(f, "phone", 40);
  if (!name || !phoneOk(phone)) return { error: "이름과 전화번호를 정확히 적어 주세요." };
  const date = str(f, "preferred_date", 10);
  const { error } = await supabasePublic().from("consultations").insert({
    name, phone,
    email: str(f, "email", 120) || null,
    preferred_date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
    preferred_time: str(f, "preferred_time", 40) || null,
    topic: str(f, "topic", 80) || null,
    message: str(f, "message") || null,
  });
  if (error) return { error: "예약을 저장하지 못했습니다. 잠시 후 다시 시도하시거나 전화로 문의해 주세요." };
  return { ok: true, message: `${name}님, 상담 예약이 접수되었습니다. 확인 후 ${phone} 번호로 연락드려 시간을 확정해 드리겠습니다.` };
}

export async function submitFreePost(_: FormState, f: FormData): Promise<FormState> {
  const g = guard(f); if (g) return { error: g };
  const title = str(f, "title", 150), body = str(f, "body", 8000), author = str(f, "author_name", 60);
  if (!title || !body || !author) return { error: "이름, 제목, 내용을 모두 적어 주세요." };
  const yt = str(f, "youtube_url", 300);
  const { error } = await supabasePublic().from("posts").insert({ board: "free", title, body, author_name: author, youtube_url: youtubeId(yt) ? yt : null, is_pinned: false, is_hidden: false });
  if (error) return { error: "글을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  revalidatePath("/community/free");
  return { ok: true, message: "글이 올라갔습니다. 감사합니다." };
}

export async function submitReview(_: FormState, f: FormData): Promise<FormState> {
  const g = guard(f); if (g) return { error: g };
  const title = str(f, "title", 150), body = str(f, "body", 8000), author = str(f, "author_name", 60);
  if (!title || !body || !author) return { error: "이름, 제목, 내용을 모두 적어 주세요." };
  const yt = str(f, "youtube_url", 300);
  const { error } = await supabasePublic().from("posts").insert({ board: "review", title, body, author_name: author, youtube_url: youtubeId(yt) ? yt : null, is_pinned: false, is_hidden: true });
  if (error) return { error: "후기를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  return { ok: true, message: "후기가 접수되었습니다. 관리자가 확인한 뒤 사이트에 올라갑니다. 감사합니다." };
}
