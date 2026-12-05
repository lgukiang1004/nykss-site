import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { signOut } from "@/lib/admin/actions";
import { groups, resources } from "@/lib/admin/resources";

export const metadata = { title: "관리자", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { db, user } = await requireAdmin();
  const [e, c, r] = await Promise.all([
    db.from("enrollments").select("id", { count: "exact", head: true }).eq("status", "새 신청"),
    db.from("consultations").select("id", { count: "exact", head: true }).eq("status", "새 예약"),
    db.from("posts").select("id", { count: "exact", head: true }).eq("board", "review").eq("is_hidden", true),
  ]);
  const badges: Record<string, number> = { enrollments: e.count ?? 0, consultations: c.count ?? 0, reviews: r.count ?? 0 };
  return (
    <div className="admin">
      <aside className="admin-side">
        <Link href="/admin" className="brand"><img src="/images/site/logo.png" alt="" width={40} height={40} /><span>관리자 화면</span></Link>
        <input type="checkbox" id="admin-menu-toggle" className="visually-hidden" />
        <label htmlFor="admin-menu-toggle" className="btn btn-sm btn-line admin-menu-btn" style={{ marginTop: 12, color: "var(--color-on-green)" }}>메뉴 열고 닫기</label>
        <div className="admin-menu">
          <nav aria-label="관리 메뉴">
            {groups.map((g) => (
              <div key={g}>
                <h2>{g}</h2>
                {resources.filter((r) => r.group === g).map((r) => (
                  <Link key={r.key} href={`/admin/${r.key}`}>{r.label}{badges[r.key] ? <span className="count">{badges[r.key]}</span> : null}</Link>
                ))}
              </div>
            ))}
            <h2>기타</h2>
            <Link href="/" target="_blank">사이트 보기</Link>
          </nav>
          <form action={signOut} style={{ marginTop: 16 }}>
            <p style={{ fontSize: ".9rem", margin: "0 8px 8px", wordBreak: "break-all" }}>{user.email}</p>
            <button className="btn btn-sm btn-line btn-block" style={{ color: "var(--color-on-green)" }}>로그아웃</button>
          </form>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
