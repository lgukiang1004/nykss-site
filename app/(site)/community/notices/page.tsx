import { PageHead, SubNav } from "@/components/PageHead";
import { PostList } from "@/components/PostView";
import { getPosts } from "@/lib/data";
import { communityMenu } from "@/lib/menus";

export const metadata = { title: "공지사항" };
export const revalidate = 60;

export default async function Notices() {
  const posts = await getPosts("notice");
  return (
    <>
      <PageHead title="공지사항" crumbs={[{ label: "커뮤니티", href: "/community/notices" }]} />
      <SubNav items={communityMenu} current="/community/notices" />
      <section className="section-tight container"><PostList posts={posts} base="/community/notices" empty="아직 공지가 없습니다." /></section>
    </>
  );
}
