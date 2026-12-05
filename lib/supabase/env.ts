/** Supabase 주소 끝에 /rest/v1 같은 경로가 붙어 있어도 기본 주소만 쓰도록 정리합니다. */
export function cleanSupabaseUrl(u: string | undefined) {
  return (u || "").trim().replace(/\/(rest|auth|storage)\/v1\/?.*$/i, "").replace(/\/+$/, "");
}
export const SUPABASE_URL = cleanSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
export const SUPABASE_ANON_KEY = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
