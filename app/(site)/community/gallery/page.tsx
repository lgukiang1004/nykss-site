import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { getAlbums } from "@/lib/data";
import { fmtDate } from "@/lib/format";
import { communityMenu } from "@/lib/menus";

export const metadata = { title: "사진과 영상" };
export const revalidate = 60;

export default async function GalleryIndex() {
  const albums = await getAlbums();
  return (
    <>
      <PageHead title="사진과 영상" lead="수업과 수료식, 연구원의 지난 시간을 모았습니다." crumbs={[{ label: "커뮤니티", href: "/community/notices" }]} />
      <SubNav items={communityMenu} current="/community/gallery" />
      <section className="section-tight container">
        {albums.length ? (
          <div className="grid-auto">
            {albums.map((a) => (
              <Link key={a.id} href={`/community/gallery/${a.id}`}>
                <div className="ph ratio-43">{a.cover_url ? <img src={a.cover_url} alt="" loading="lazy" /> : null}</div>
                <p style={{ marginTop: 10, fontWeight: 700, fontSize: "1.1875rem" }}>{a.title}</p>
                {a.event_date ? <p className="label">{fmtDate(a.event_date)}</p> : null}
              </Link>
            ))}
          </div>
        ) : <p className="empty">아직 올라온 앨범이 없습니다.</p>}
      </section>
    </>
  );
}
