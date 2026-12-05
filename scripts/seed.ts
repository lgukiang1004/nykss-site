/**
 * 처음 내용(기존 사이트에서 옮긴 글, 영상 232개, 사진 앨범 등)을 Supabase 에 넣습니다.
 * 사용법: .env.local 에 SUPABASE_SERVICE_ROLE_KEY 를 넣은 뒤 `npm run seed`
 * 이미 내용이 들어 있으면 건너뜁니다. (다시 넣으려면 --force)
 */
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import * as seed from "../data/content";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) { console.error("NEXT_PUBLIC_SUPABASE_URL 과 SUPABASE_SERVICE_ROLE_KEY 를 .env.local 에 넣어 주세요."); process.exit(1); }
const db = createClient(url, key, { auth: { persistSession: false } });
const force = process.argv.includes("--force");

const ids = new Map<string, string>();
const uid = (old: string | null) => { if (!old) return null; if (!ids.has(old)) ids.set(old, randomUUID()); return ids.get(old)!; };

async function put(table: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await db.from(table).insert(rows.slice(i, i + 200));
    if (error) { console.error(`${table}:`, error.message); process.exit(1); }
  }
  console.log(`${table}: ${rows.length}건`);
}

(async () => {
  const { count } = await db.from("videos").select("id", { count: "exact", head: true });
  if (count && !force) { console.log("이미 내용이 들어 있어 건너뜁니다. 다시 넣으려면 npm run seed -- --force"); return; }
  if (force) for (const t of ["album_items", "albums", "videos", "video_categories", "columns", "posts", "class_sessions", "courses", "products"]) await db.from(t).delete().not("id", "is", null);

  await put("courses", seed.seedCourses.map((c) => ({ ...c, id: uid(c.id) })));
  await put("class_sessions", seed.seedSessions.map((s) => ({ ...s, id: uid(s.id), course_id: uid(s.course_id) })));
  await put("posts", seed.seedPosts.map((p) => ({ ...p, id: uid(p.id) })));
  await put("video_categories", seed.seedVideoCategories.map((c) => ({ ...c, id: uid(c.id) })));
  await put("videos", seed.seedVideos.map((v) => ({ ...v, id: uid(v.id), category_id: uid(v.category_id) })));
  await put("columns", seed.seedColumns.map((c) => ({ ...c, id: uid(c.id) })));
  await put("products", seed.seedProducts.map((p) => ({ ...p, id: uid(p.id) })));
  await put("albums", seed.seedAlbums.map((a) => ({ ...a, id: uid(a.id) })));
  await put("album_items", seed.seedAlbumItems.map((i) => ({ ...i, id: uid(i.id), album_id: uid(i.album_id) })));
  console.log("끝났습니다.");
})();
