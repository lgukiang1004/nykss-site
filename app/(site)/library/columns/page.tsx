import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { getColumns } from "@/lib/data";
import { fmtDate } from "@/lib/format";
import { libraryMenu } from "@/lib/menus";

export const metadata = { title: "스본스도 칼럼" };
export const revalidate = 60;

export default async function Columns() {
  const columns = await getColumns();
  return (
    <>
      <PageHead title="스본스도 칼럼" lead="스본스도와 몸의 회복 원리에 대한 원장 칼럼" crumbs={[{ label: "스본스도 자료실", href: "/library/videos" }, { label: "칼럼", href: "/library/columns" }]} />
      <SubNav items={libraryMenu} current="/library/columns" />
      <section className="section-tight container">
        <div className="grid">
          {columns.map((c) => (
            <Link key={c.id} href={`/library/columns/${c.id}`} className="card" style={{ overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))" }}>
              <div className="ph ratio-169" style={{ borderRadius: 0, height: "100%" }}>{c.cover_url ? <img src={c.cover_url} alt="" loading="lazy" /> : null}</div>
              <div style={{ padding: "22px clamp(18px, 3vw, 32px)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
                <p className="label">{fmtDate(c.published_at)}</p>
                <h2 style={{ fontSize: "var(--text-title)", lineHeight: 1.45 }}>{c.title}</h2>
                {c.summary ? <p className="muted">{c.summary}</p> : null}
                <span className="more" style={{ alignSelf: "flex-start" }}>읽기</span>
              </div>
            </Link>
          ))}
          {!columns.length && <p className="empty">아직 올라온 칼럼이 없습니다.</p>}
        </div>
      </section>
    </>
  );
}
