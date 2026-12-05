import { LoginForm } from "./LoginForm";

export const metadata = { title: "관리자 로그인", robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ denied?: string; setup?: string }> }) {
  const sp = await searchParams;
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 20, background: "var(--color-paper-2)" }}>
      <div className="card" style={{ width: "100%", maxWidth: 440, padding: "clamp(22px, 4vw, 36px)" }}>
        <div className="brand" style={{ marginBottom: 18 }}><img src="/images/site/logo.png" alt="" width={44} height={44} /><span>관리자 로그인</span></div>
        {sp.setup ? <p className="notice-box" style={{ marginBottom: 16 }}>데이터베이스(Supabase)를 연결해야 관리자 화면을 쓸 수 있습니다. 설치 안내서(README)를 봐 주세요.</p> : null}
        {sp.denied ? <p className="err-box" style={{ marginBottom: 16 }}>이 계정은 관리자로 등록되어 있지 않습니다.</p> : null}
        <LoginForm />
        <a href="/" className="more" style={{ display: "inline-block", marginTop: 20 }}>사이트로 돌아가기</a>
      </div>
    </main>
  );
}
