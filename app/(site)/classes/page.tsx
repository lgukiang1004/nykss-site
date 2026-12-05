import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { SessionCard } from "@/components/SessionCard";
import { getCourses, getSessions } from "@/lib/data";
import { classMenu } from "@/lib/menus";

export const metadata = { title: "교육과정과 수업 일정" };
export const revalidate = 60;

export default async function Classes() {
  const [courses, sessions] = await Promise.all([getCourses(), getSessions()]);
  const courseById = Object.fromEntries(courses.map((c) => [c.id, c]));
  const active = sessions.filter((s) => s.status !== "종료");
  const past = sessions.filter((s) => s.status === "종료");
  return (
    <>
      <PageHead title="교육과정과 수업 일정" lead="초급반에서 시작해 통합고급반으로 정규과정을 마칩니다." crumbs={[{ label: "수업 안내", href: "/classes" }]} />
      <SubNav items={classMenu} current="/classes" />
      <section className="section-tight container">
        <h2 className="h-section">수업 일정</h2>
        {active.length ? (
          <div className="grid-auto" style={{ marginTop: 20 }}>
            {active.map((s) => <SessionCard key={s.id} s={s} course={s.course_id ? courseById[s.course_id] : undefined} />)}
          </div>
        ) : <p className="empty" style={{ marginTop: 20 }}>지금 열려 있는 수업이 없습니다. 상담 예약을 남겨 주시면 다음 일정을 알려 드립니다.</p>}
      </section>

      <section className="section band-paper">
        <div className="container">
          <h2 className="h-section">교육과정</h2>
          <div className="grid" style={{ marginTop: 20 }}>
            {courses.map((c, i) => (
              <article key={c.id} className="card" style={{ padding: "clamp(20px, 3vw, 32px)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 14px" }}>
                  <span className="badge badge-green">{i + 1}단계</span>
                  <h3 style={{ fontSize: "1.75rem" }}>{c.name}</h3>
                </div>
                {c.summary ? <p className="lead" style={{ marginTop: 10 }}>{c.summary}</p> : null}
                <dl className="facts" style={{ marginTop: 16 }}>
                  {c.audience ? <div><dt>대상</dt><dd>{c.audience}</dd></div> : null}
                  {c.hours ? <div><dt>시간</dt><dd>{c.hours}</dd></div> : null}
                  {c.fee ? <div><dt>수강료</dt><dd>{c.fee}</dd></div> : null}
                </dl>
                {c.description ? <p style={{ marginTop: 16, whiteSpace: "pre-line" }}>{c.description}</p> : null}
              </article>
            ))}
          </div>
          <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="btn btn-orange" href="/apply">수강 신청하기</Link>
            <Link className="btn btn-line" style={{ color: "var(--color-green)" }} href="/consult">상담 예약하기</Link>
          </div>
        </div>
      </section>

      {past.length > 0 && (
        <section className="section container">
          <h2 className="h-title">지난 수업</h2>
          <div className="list-rows" style={{ marginTop: 12 }}>
            {past.map((s) => <div key={s.id}><span>{s.title}</span><span className="date">{s.start_date ?? ""}</span></div>)}
          </div>
        </section>
      )}
    </>
  );
}
