import { ActionForm, Field } from "@/components/Forms";
import { PageHead, SubNav } from "@/components/PageHead";
import { YouTube } from "@/components/YouTube";
import { submitReview } from "@/lib/actions";
import { getPosts } from "@/lib/data";
import { fmtDate } from "@/lib/format";
import { libraryMenu } from "@/lib/menus";

export const metadata = { title: "체험 후기" };
export const revalidate = 60;

export default async function Reviews() {
  const reviews = await getPosts("review");
  const videos = reviews.filter((r) => r.youtube_url);
  const texts = reviews.filter((r) => !r.youtube_url || r.body);
  return (
    <>
      <PageHead title="체험 후기" lead="스본스도를 경험한 분들의 이야기입니다." crumbs={[{ label: "스본스도 자료실", href: "/library/videos" }, { label: "체험 후기", href: "/library/reviews" }]} />
      <SubNav items={libraryMenu} current="/library/reviews" />
      {videos.length > 0 && (
        <section className="section-tight container">
          <h2 className="h-section">후기 영상</h2>
          <div className="grid-auto" style={{ marginTop: 20 }}>
            {videos.map((v) => <div key={v.id} id={v.id}><YouTube url={v.youtube_url!} title={v.title} /><p style={{ marginTop: 10, fontWeight: 500 }}>{v.title}</p></div>)}
          </div>
        </section>
      )}
      <section className="section-tight container">
        <h2 className="h-section">후기 글</h2>
        <div className="grid" style={{ marginTop: 20 }}>
          {texts.filter((r) => r.body).map((r) => (
            <article key={r.id} id={r.id} className="card" style={{ padding: "clamp(20px, 3vw, 30px)" }}>
              <h3 className="h-title">{r.title}</h3>
              <p className="label" style={{ marginTop: 4 }}>{r.author_name} · {fmtDate(r.created_at)}</p>
              <p style={{ marginTop: 14, whiteSpace: "pre-line" }}>{r.body}</p>
            </article>
          ))}
        </div>
        <p className="notice-box" style={{ marginTop: 20 }}>체험 후기는 개인의 경험이며 의학적 진단과 치료를 대신하지 않습니다.</p>
      </section>
      <section className="section band-paper">
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 className="h-section">후기 남기기</h2>
          <p className="lead" style={{ margin: "8px 0 24px" }}>남겨 주신 후기는 관리자가 확인한 뒤 사이트에 올라갑니다.</p>
          <ActionForm action={submitReview} submitLabel="후기 보내기">
            <Field label="이름" name="author_name" required hint="예: 홍길동 집사, 1기생 김OO" />
            <Field label="제목" name="title" required />
            <Field label="내용" name="body" type="textarea" required />
            <Field label="유튜브 영상 주소" name="youtube_url" type="url" hint="후기 영상이 있으면 유튜브 주소를 붙여 넣어 주세요. 없으면 비워 두세요." />
          </ActionForm>
        </div>
      </section>
    </>
  );
}
