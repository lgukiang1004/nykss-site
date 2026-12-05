import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";

export default async function Dashboard() {
  const { db } = await requireAdmin();
  const [e, c, r, f, s] = await Promise.all([
    db.from("enrollments").select("id", { count: "exact", head: true }).eq("status", "새 신청"),
    db.from("consultations").select("id", { count: "exact", head: true }).eq("status", "새 예약"),
    db.from("posts").select("id", { count: "exact", head: true }).eq("board", "review").eq("is_hidden", true),
    db.from("posts").select("id", { count: "exact", head: true }).eq("board", "free"),
    db.from("class_sessions").select("id", { count: "exact", head: true }).in("status", ["모집 중", "모집 예정", "진행 중"]),
  ]);
  const stats = [
    { href: "/admin/enrollments", n: e.count ?? 0, label: "확인할 새 수강 신청" },
    { href: "/admin/consultations", n: c.count ?? 0, label: "확인할 새 상담 예약" },
    { href: "/admin/reviews", n: r.count ?? 0, label: "승인을 기다리는 후기" },
    { href: "/admin/sessions", n: s.count ?? 0, label: "모집 중이거나 진행 중인 수업" },
    { href: "/admin/free", n: f.count ?? 0, label: "자유게시판 글" },
  ];
  const quick = [
    ["/admin/sessions/new", "새 수업 일정 만들기"], ["/admin/notices/new", "공지 쓰기"], ["/admin/columns/new", "칼럼 쓰기"],
    ["/admin/videos/new", "유튜브 영상 올리기"], ["/admin/albums/new", "사진 앨범 만들기"], ["/admin/products/new", "용품 올리기"],
  ];
  return (
    <>
      <h1>안녕하세요</h1>
      <p className="lead" style={{ margin: "6px 0 24px" }}>오늘 확인할 일과 자주 쓰는 메뉴입니다.</p>
      <div className="stat-grid">{stats.map((s) => <Link key={s.href} href={s.href}><strong>{s.n}</strong>{s.label}</Link>)}</div>
      <h2 className="h-title" style={{ margin: "36px 0 14px" }}>바로 하기</h2>
      <div className="grid-auto-sm">{quick.map(([href, label]) => <Link key={href} className="btn btn-soft" href={href}>{label}</Link>)}</div>
    </>
  );
}
