import { ActionForm, Field } from "@/components/Forms";
import { PageHead, SubNav } from "@/components/PageHead";
import { submitConsultation } from "@/lib/actions";
import { site } from "@/lib/config";
import { classMenu } from "@/lib/menus";

export const metadata = { title: "상담 예약" };

const topics = ["수강 상담", "스본스도 체험", "통증 상담", "기타 문의"];
const times = ["오전 (9시~12시)", "오후 (12시~3시)", "늦은 오후 (3시~6시)", "언제든 괜찮아요"];

export default function Consult() {
  return (
    <>
      <PageHead title="상담 예약" lead="원하시는 날짜와 시간을 남겨 주시면 전화로 확인해 드립니다." crumbs={[{ label: "수업 안내", href: "/classes" }, { label: "상담 예약", href: "/consult" }]} />
      <SubNav items={classMenu} current="/consult" />
      <section className="section container" style={{ maxWidth: 760 }}>
        <ActionForm action={submitConsultation} submitLabel="상담 예약 보내기">
          <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="legend" style={{ marginBottom: 8 }}>상담 내용</legend>
            <div className="choice-grid">
              {topics.map((t, i) => <label key={t} className="choice"><input type="radio" name="topic" value={t} defaultChecked={i === 0} /><span style={{ fontWeight: 700 }}>{t}</span></label>)}
            </div>
          </fieldset>
          <Field label="원하시는 날짜" name="preferred_date" type="date" hint="정확하지 않아도 괜찮습니다." />
          <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="legend" style={{ marginBottom: 8 }}>원하시는 시간</legend>
            <div className="choice-grid">
              {times.map((t, i) => <label key={t} className="choice"><input type="radio" name="preferred_time" value={t} defaultChecked={i === 3} /><span style={{ fontWeight: 700 }}>{t}</span></label>)}
            </div>
          </fieldset>
          <Field label="이름" name="name" required autoComplete="name" />
          <Field label="전화번호" name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="예: 718-123-4567" />
          <Field label="이메일" name="email" type="email" inputMode="email" autoComplete="email" hint="없으시면 비워 두셔도 됩니다." />
          <Field label="더 남기실 말씀" name="message" type="textarea" />
          <p className="muted" style={{ fontSize: "var(--text-sm)" }}>급하시면 전화 주세요: <a href={`tel:${site.phones[0].tel}`} style={{ fontWeight: 700 }}>{site.phones[0].label}</a> / <a href={`tel:${site.phones[1].tel}`} style={{ fontWeight: 700 }}>{site.phones[1].label}</a></p>
        </ActionForm>
      </section>
    </>
  );
}
