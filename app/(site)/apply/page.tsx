import Link from "next/link";
import { ActionForm, Field } from "@/components/Forms";
import { PageHead, SubNav } from "@/components/PageHead";
import { submitEnrollment } from "@/lib/actions";
import { site } from "@/lib/config";
import { getCourses, getSessions } from "@/lib/data";
import { classMenu } from "@/lib/menus";

export const metadata = { title: "수강 신청" };

export default async function Apply({ searchParams }: { searchParams: Promise<{ session?: string }> }) {
  const { session } = await searchParams;
  const [sessions, courses] = await Promise.all([getSessions(), getCourses()]);
  const open = sessions.filter((s) => s.status === "모집 중" || s.status === "모집 예정");
  const courseName = (id: string | null) => courses.find((c) => c.id === id)?.name ?? "";
  const selected = open.find((s) => s.id === session)?.id ?? open[0]?.id ?? "";
  return (
    <>
      <PageHead title="수강 신청" lead="아래 내용을 적어 보내 주시면 확인 후 전화로 연락드립니다." crumbs={[{ label: "수업 안내", href: "/classes" }, { label: "수강 신청", href: "/apply" }]} />
      <SubNav items={classMenu} current="/apply" />
      <section className="section container" style={{ maxWidth: 760 }}>
        <ActionForm action={submitEnrollment} submitLabel="수강 신청 보내기" doneLink={<Link className="btn" href="/classes">수업 일정으로 돌아가기</Link>}>
          <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="legend" style={{ marginBottom: 8 }}>신청할 수업<span className="req" aria-hidden="true">*</span></legend>
            {open.length ? (
              <div className="choice-grid">
                {open.map((s) => (
                  <label key={s.id} className="choice">
                    <input type="radio" name="session_pick" value={s.id} defaultChecked={s.id === selected} required />
                    <span><strong style={{ display: "block" }}>{s.title}</strong><span className="muted" style={{ fontSize: "var(--text-sm)" }}>{courseName(s.course_id)} {s.status}{s.schedule ? `, ${s.schedule}` : ""}</span></span>
                  </label>
                ))}
                <label className="choice">
                  <input type="radio" name="session_pick" value="" required />
                  <span><strong style={{ display: "block" }}>아직 잘 모르겠어요</strong><span className="muted" style={{ fontSize: "var(--text-sm)" }}>전화로 안내받을게요</span></span>
                </label>
              </div>
            ) : <p className="notice-box">지금 모집 중인 수업이 없습니다. 신청을 남겨 주시면 다음 일정이 정해질 때 연락드립니다.</p>}
          </fieldset>
          <SessionHidden open={open.map((s) => ({ id: s.id, label: s.title }))} />
          <Field label="이름" name="name" required autoComplete="name" />
          <Field label="전화번호" name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="예: 718-123-4567" />
          <Field label="이메일" name="email" type="email" inputMode="email" autoComplete="email" hint="없으시면 비워 두셔도 됩니다." />
          <Field label="출석 교회 또는 소개해 주신 분" name="church" hint="선택 사항입니다." />
          <Field label="하고 싶은 말씀" name="message" type="textarea" hint="불편한 곳이나 궁금한 점을 적어 주세요." />
          <p className="muted" style={{ fontSize: "var(--text-sm)" }}>남겨 주신 연락처는 수강 안내에만 사용합니다. 전화 신청도 받습니다: <a href={`tel:${site.phones[0].tel}`} style={{ fontWeight: 700 }}>{site.phones[0].label}</a></p>
        </ActionForm>
      </section>
    </>
  );
}

function SessionHidden({ open }: { open: { id: string; label: string }[] }) {
  // 선택한 수업의 id 와 이름을 함께 보냅니다 (자바스크립트가 꺼져 있어도 동작하도록 서버에서 다시 확인)
  return <input type="hidden" name="session_map" value={JSON.stringify(open)} />;
}
