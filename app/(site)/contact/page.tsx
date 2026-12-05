import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { site } from "@/lib/config";
import { aboutMenu } from "@/lib/menus";

export const metadata = { title: "오시는 길과 연락처" };

export default function Contact() {
  return (
    <>
      <PageHead title="오시는 길과 연락처" crumbs={[{ label: "연구원 소개", href: "/about" }, { label: "오시는 길", href: "/contact" }]} />
      <SubNav items={aboutMenu} current="/contact" />
      <section className="section container split" style={{ alignItems: "start" }}>
        <div>
          <dl className="facts">
            <div><dt>주소</dt><dd>{site.address}<br /><span className="muted">{site.addressNote}</span></dd></div>
            {site.phones.map((p, i) => <div key={p.tel}><dt>{i === 0 ? "전화" : "전화 2"}</dt><dd><a href={`tel:${p.tel}`} style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>{p.label}</a>{p.note ? <span className="muted"> ({p.note})</span> : null}</dd></div>)}
          </dl>
          <div style={{ marginTop: 24, display: "grid", gap: 12, maxWidth: 420 }}>
            <a className="btn btn-orange" href={`tel:${site.phones[0].tel}`}>지금 전화하기</a>
            <a className="btn btn-line" style={{ color: "var(--color-green)" }} href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noreferrer">구글 지도로 길 찾기</a>
            <Link className="btn btn-soft" href="/consult">상담 예약하기</Link>
          </div>
        </div>
        <div className="ph" style={{ minHeight: 420, borderRadius: "var(--radius)" }}>
          <iframe title="지도" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} loading="lazy" />
        </div>
      </section>
    </>
  );
}
