import { NextResponse } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/env";
import { supabasePublic } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

// 연결 점검용: 데이터베이스 주소 모양과 시험 조회 결과만 보여 줍니다 (키는 보이지 않음)
export async function GET() {
  const out: Record<string, unknown> = {
    url: SUPABASE_URL ? JSON.stringify(SUPABASE_URL) : "(없음)",
    keyStart: SUPABASE_ANON_KEY ? SUPABASE_ANON_KEY.slice(0, 15) + "... 길이 " + SUPABASE_ANON_KEY.length : "(없음)",
  };
  try {
    const { data, error } = await supabasePublic().from("video_categories").select("id").limit(1);
    out.query = error ? { error: error.message, code: error.code, details: error.details, hint: error.hint } : { ok: true, rows: data?.length };
  } catch (e) {
    out.query = { thrown: String(e) };
  }
  return NextResponse.json(out);
}
