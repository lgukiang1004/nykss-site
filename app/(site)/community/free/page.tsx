import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { PostList } from "@/components/PostView";
import { getPosts } from "@/lib/data";
import { communityMenu } from "@/lib/menus";

export const metadata = { title: "자유게시판" };
export const dynamic = "force-dynamic";

export default async function Free() {
  const posts = await getPosts("free");
  return (
    <>
      <PageHead title="자유게시판" lead="궁금한 점과 소식을 자유롭게 나눠 주세요." crumbs={[{ label: "커뮤니티", href: "/community/notices" }]} />
      <SubNav items={communityMenu} current="/community/free" />
      <section className="section-tight container">
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}><Link className="btn" href="/community/free/new">글쓰기</Link></div>
        <PostList posts={posts} base="/community/free" empty="첫 글을 남겨 주세요." />
      </section>
    </>
  );
}
