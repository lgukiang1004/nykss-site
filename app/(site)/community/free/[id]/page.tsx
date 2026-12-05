import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { PostDetail } from "@/components/PostView";
import { getPost } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function FreePost({ params }: { params: Promise<{ id: string }> }) {
  const post = await getPost((await params).id);
  if (!post || post.board !== "free") notFound();
  return (
    <>
      <PageHead title={post.title} crumbs={[{ label: "자유게시판", href: "/community/free" }]} />
      <PostDetail post={post} back="/community/free" backLabel="목록으로" />
    </>
  );
}
