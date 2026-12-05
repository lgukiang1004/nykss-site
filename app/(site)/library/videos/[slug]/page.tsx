import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { YouTube } from "@/components/YouTube";
import { getVideoCategories, getVideos } from "@/lib/data";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = (await getVideoCategories()).find((c) => c.slug === slug);
  return { title: cat ? `${cat.name} 영상` : "영상" };
}

export default async function VideoCategory({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cats = await getVideoCategories();
  const cat = cats.find((c) => c.slug === decodeURIComponent(slug));
  if (!cat) notFound();
  const videos = await getVideos(cat.id);
  return (
    <>
      <PageHead title={`${cat.name} 영상`} lead={cat.description || undefined} crumbs={[{ label: "스본스도 영상", href: "/library/videos" }, { label: cat.name, href: `/library/videos/${cat.slug}` }]} />
      <div className="band-paper">
        <nav className="container subnav" aria-label="부위 선택">
          {cats.map((c) => <Link key={c.id} href={`/library/videos/${c.slug}`} aria-current={c.id === cat.id ? "page" : undefined}>{c.name}</Link>)}
        </nav>
      </div>
      <section className="section-tight container">
        <p className="muted">영상 {videos.length}개. 화면을 누르면 바로 재생됩니다.</p>
        {videos.length ? (
          <div className="grid-auto" style={{ marginTop: 16 }}>
            {videos.map((v) => <div key={v.id}><YouTube url={v.youtube_url} title={v.title} /><p style={{ marginTop: 10, fontWeight: 500, lineHeight: 1.5 }}>{v.title}</p></div>)}
          </div>
        ) : <p className="empty" style={{ marginTop: 16 }}>아직 올라온 영상이 없습니다.</p>}
      </section>
    </>
  );
}
