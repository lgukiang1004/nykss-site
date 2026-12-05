/** data/content.ts 의 처음 내용을 supabase/seed.sql 로 만듭니다. (Supabase SQL Editor 에 붙여 넣어 실행) */
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import * as seed from "../data/content";

const ids = new Map<string, string>();
const uid = (old: string | null) => { if (!old) return null; if (!ids.has(old)) ids.set(old, randomUUID()); return ids.get(old)!; };
const lit = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") return String(v);
  if (Array.isArray(v)) return v.length ? `array[${v.map(lit).join(",")}]::text[]` : "'{}'::text[]";
  return "'" + String(v).replace(/'/g, "''") + "'";
};
const out: string[] = ["-- 처음 내용 넣기. schema.sql 을 먼저 실행한 뒤 이 파일을 실행하세요.", "begin;"];
function put(table: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const cols = Object.keys(rows[0]);
  for (let i = 0; i < rows.length; i += 50) {
    out.push(`insert into ${table} (${cols.join(", ")}) values\n` + rows.slice(i, i + 50).map((r) => `(${cols.map((c) => lit(r[c])).join(", ")})`).join(",\n") + ";");
  }
}
put("courses", seed.seedCourses.map((c) => ({ ...c, id: uid(c.id) })));
put("class_sessions", seed.seedSessions.map((s) => ({ ...s, id: uid(s.id), course_id: uid(s.course_id) })));
put("posts", seed.seedPosts.map((p) => ({ ...p, id: uid(p.id) })));
put("video_categories", seed.seedVideoCategories.map((c) => ({ ...c, id: uid(c.id) })));
put("videos", seed.seedVideos.map((v) => ({ ...v, id: uid(v.id), category_id: uid(v.category_id) })));
put("columns", seed.seedColumns.map((c) => ({ ...c, id: uid(c.id) })));
put("albums", seed.seedAlbums.map((a) => ({ ...a, id: uid(a.id) })));
put("album_items", seed.seedAlbumItems.map((i) => ({ ...i, id: uid(i.id), album_id: uid(i.album_id) })));
out.push("commit;");
writeFileSync("supabase/seed.sql", out.join("\n\n") + "\n");
console.log("supabase/seed.sql", out.length);
