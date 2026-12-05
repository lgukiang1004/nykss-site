/**
 * 관리자 계정을 만듭니다.
 * 사용법: npm run create-admin -- 이메일 비밀번호
 * 이미 있는 계정이면 관리자 권한만 줍니다.
 */
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const [email, password] = process.argv.slice(2);
if (!url || !key) { console.error("NEXT_PUBLIC_SUPABASE_URL 과 SUPABASE_SERVICE_ROLE_KEY 를 .env.local 에 넣어 주세요."); process.exit(1); }
if (!email) { console.error("사용법: npm run create-admin -- 이메일 비밀번호"); process.exit(1); }
const db = createClient(url, key, { auth: { persistSession: false } });

(async () => {
  let userId: string | undefined;
  if (password) {
    const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
    if (data?.user) userId = data.user.id;
    else if (error && !/already/i.test(error.message)) { console.error(error.message); process.exit(1); }
  }
  if (!userId) {
    const { data } = await db.auth.admin.listUsers({ perPage: 1000 });
    userId = data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase())?.id;
  }
  if (!userId) { console.error("계정을 찾지 못했습니다. 비밀번호도 함께 적어 주세요."); process.exit(1); }
  const { error } = await db.from("admins").upsert({ user_id: userId });
  if (error) { console.error(error.message); process.exit(1); }
  console.log(`${email} 계정을 관리자로 등록했습니다.`);
})();
