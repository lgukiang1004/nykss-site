import Link from "next/link";
import type { ClassSession, Course } from "@/lib/types";
import { fmtDate } from "@/lib/format";

export function statusBadge(status: string) {
  if (status === "모집 중") return "badge badge-orange";
  if (status === "진행 중") return "badge badge-green";
  return "badge";
}

export function SessionCard({ s, course }: { s: ClassSession; course?: Course }) {
  const period = s.start_date ? `${fmtDate(s.start_date)}${s.end_date ? ` ~ ${fmtDate(s.end_date, { withYear: false })}` : ""}` : "";
  const canApply = s.status === "모집 중" || s.status === "모집 예정";
  return (
    <div className="card" style={{ padding: 26, display: "flex", flexDirection: "column", gap: 14 }}>
      <span className={statusBadge(s.status)} style={{ alignSelf: "flex-start" }}>{s.status}</span>
      <div>
        {course ? <p className="label">{course.name}</p> : null}
        <h3 style={{ fontSize: "1.625rem" }}>{s.title}</h3>
      </div>
      <dl className="facts" style={{ margin: 0, borderTopWidth: 1, borderTopColor: "var(--color-rule)" }}>
        {period ? <div><dt>기간</dt><dd>{period}</dd></div> : null}
        {s.schedule ? <div><dt>일정</dt><dd>{s.schedule}</dd></div> : null}
        {s.time_text ? <div><dt>시간</dt><dd>{s.time_text}</dd></div> : null}
        {s.location ? <div><dt>장소</dt><dd>{s.location}</dd></div> : null}
        {s.capacity ? <div><dt>정원</dt><dd>{s.capacity}명</dd></div> : null}
        {s.fee ? <div><dt>수강료</dt><dd>{s.fee}</dd></div> : null}
      </dl>
      {s.notes ? <p className="muted">{s.notes}</p> : null}
      <div style={{ marginTop: "auto", display: "grid", gap: 10 }}>
        {canApply ? (
          <Link className="btn" href={`/apply?session=${s.id}`}>{s.status === "모집 예정" ? "미리 신청하기" : "이 수업 신청하기"}</Link>
        ) : (
          <Link className="btn btn-soft" href="/consult">다음 기수 문의하기</Link>
        )}
      </div>
    </div>
  );
}
