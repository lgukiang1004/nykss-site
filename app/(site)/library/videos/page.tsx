import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { YouTube } from "@/components/YouTube";
import { getFeaturedVideos, getVideoCategories, getVideoCounts } from "@/lib/data";
import { libraryMenu } from "@/lib/menus";

export const metadata = { title: "스본스도 영상" };
export const revalidate = 300;

export default async function Videos() {
  const [cats, counts, featured] = await Promise.all([getVideoCategories(), getVideoCounts(), getFeaturedVideos()]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return (
    <>
      <PageHead title="스본스도 영상" lead={`아픈 부위를 고르시면 관련 영상을 모아 보여 드립니다. 모두 ${total}개의 영상이 있습니다.`} crumbs={[{ label: "스본스도 자료실", href: "/library/videos" }]} />
      <SubNav items={libraryMenu} current="/library/videos" />
      <section className="section-tight container">
        <h2 className="h-section">부위별로 찾기</h2>
        <div className="grid-auto" style={{ marginTop: 20 }}>
          {cats.map((c) => (
            <Link key={c.id} href={`/library/videos/${c.slug}`} className="card" style={{ padding: "20px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <span>
                <span style={{ display: "block", fontSize: "1.375rem", fontWeight: 700, color: "var(--color-green)" }}>{c.name}</span>
                {c.description ? <span className="muted" style={{ fontSize: "var(--text-sm)" }}>{c.description}</span> : null}
              </span>
              <span className="badge badge-green" style={{ flex: "none" }}>{counts[c.id] || 0}개</span>
            </Link>
          ))}
        </div>
      </section>
      {featured.length > 0 && (
        <section className="section band-paper">
          <div className="container">
            <h2 className="h-section">추천 영상</h2>
            <div className="grid-auto" style={{ marginTop: 20 }}>
              {featured.map((v) => <div key={v.id}><YouTube url={v.youtube_url} title={v.title} /><p style={{ marginTop: 10, fontWeight: 500 }}>{v.title}</p></div>)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
