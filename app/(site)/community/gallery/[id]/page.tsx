import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { PageHead } from "@/components/PageHead";
import { getAlbum } from "@/lib/data";
import { fmtDate } from "@/lib/format";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const a = await getAlbum((await params).id);
  return a ? { title: a.album.title } : {};
}

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const data = await getAlbum((await params).id);
  if (!data) notFound();
  const { album, items } = data;
  return (
    <>
      <PageHead title={album.title} lead={[fmtDate(album.event_date), album.description].filter(Boolean).join(", ") || undefined} crumbs={[{ label: "사진과 영상", href: "/community/gallery" }]} />
      <section className="section-tight container">
        <p className="muted" style={{ marginBottom: 14 }}>사진을 누르면 크게 볼 수 있습니다.</p>
        {items.length ? <Gallery items={items} title={album.title} /> : <p className="empty">아직 사진이 없습니다.</p>}
        <Link className="btn btn-soft" href="/community/gallery" style={{ marginTop: 28 }}>앨범 목록으로</Link>
      </section>
    </>
  );
}
