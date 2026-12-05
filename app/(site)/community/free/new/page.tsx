import Link from "next/link";
import { ActionForm, Field } from "@/components/Forms";
import { PageHead } from "@/components/PageHead";
import { submitFreePost } from "@/lib/actions";

export const metadata = { title: "자유게시판 글쓰기" };

export default function NewFree() {
  return (
    <>
      <PageHead title="자유게시판 글쓰기" crumbs={[{ label: "자유게시판", href: "/community/free" }]} />
      <section className="section-tight container" style={{ maxWidth: 760 }}>
        <ActionForm action={submitFreePost} submitLabel="글 올리기" doneLink={<Link className="btn" href="/community/free">목록에서 보기</Link>}>
          <Field label="이름" name="author_name" required />
          <Field label="제목" name="title" required />
          <Field label="내용" name="body" type="textarea" required />
          <Field label="유튜브 영상 주소" name="youtube_url" type="url" hint="선택 사항입니다." />
          <p className="muted" style={{ fontSize: "var(--text-sm)" }}>글은 바로 올라갑니다. 다른 분께 불편을 주는 글은 관리자가 내릴 수 있습니다.</p>
        </ActionForm>
      </section>
    </>
  );
}
