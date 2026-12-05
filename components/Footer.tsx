import Link from "next/link";
import { nav, site } from "@/lib/config";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-title)", color: "var(--color-on-green)", maxWidth: "26ch" }}>
          몸의 질서를 따르는 회복, 뉴욕에서 함께 배웁니다.
        </p>
        <div className="footer-grid" style={{ marginTop: 32 }}>
          <div>
            <h2>연락처</h2>
            <ul>
              {site.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.label}</a>{p.note ? ` (${p.note})` : ""}</li>)}
              <li>{site.address}</li>
            </ul>
          </div>
          {nav.map((g) => (
            <div key={g.href}>
              <h2>{g.label}</h2>
              <ul>{g.children.map((c) => <li key={c.href}><Link href={c.href}>{c.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36, paddingTop: 20, borderTop: "1px solid var(--color-green-soft)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, fontSize: "var(--text-sm)" }}>
          <span>주관 {site.name} (NYKSS)</span>
          <span style={{ display: "flex", gap: 20 }}>
            {site.youtube ? <a href={site.youtube} target="_blank" rel="noreferrer">유튜브 채널</a> : null}
            <Link href="/admin">관리자</Link>
          </span>
        </div>
        <p style={{ marginTop: 16, fontSize: "0.9375rem" }}>
          이 사이트의 내용과 체험 후기는 개인의 경험과 일반 정보이며, 의학적 진단과 치료를 대신하지 않습니다.
        </p>
      </div>
    </footer>
  );
}
