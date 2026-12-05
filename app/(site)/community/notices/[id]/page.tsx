import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { PostDetail } from "@/components/PostView";
import { getPost } from "@/lib/data";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const p = await getPost((await params).id);
  return p ? { title: p.title } : {};
}

export default async function Notice({ params }: { params: Promise<{ id: string }> }) {
  const post = await getPost((await params).id);
  if (!post || post.board !== "notice") notFound();
  return (
    <>
      <PageHead title={post.title} crumbs={[{ label: "공지사항", href: "/community/notices" }]} />
      <PostDetail post={post} back="/community/notices" backLabel="공지 목록으로" />
    </>
  );
}
