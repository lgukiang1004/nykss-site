"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/config";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container bar">
        <Link href="/" className="brand" aria-label={`${site.name} 홈`}>
          <img src="/images/site/logo.png" alt="" width={44} height={44} />
          <span>{site.name}</span>
        </Link>
        <nav className="desk-nav" aria-label="주 메뉴">
          <ul>
            {nav.map((g) => (
              <li key={g.href}>
                <Link className="top" href={g.href}>{g.label}</Link>
                <ul className="sub">
                  {g.children.map((c) => <li key={c.href}><Link href={c.href}>{c.label}</Link></li>)}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${site.phones[0].tel}`}><Icon name="phone" />{site.phones[0].label}</a>
          <Link className="btn" href="/apply">수강 신청</Link>
        </div>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
          <Icon name={open ? "close" : "menu"} />{open ? "닫기" : "메뉴"}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="전체 메뉴">
          <div className="mm-top">
            <Link href="/" className="brand" aria-label={`${site.name} 홈`}>
              <img src="/images/site/logo.png" alt="" width={44} height={44} />
              <span>{site.name}</span>
            </Link>
            <button className="menu-btn" onClick={() => setOpen(false)}><Icon name="close" />닫기</button>
          </div>
          <div style={{ display: "grid", gap: 10, gridTemplateColumns: "1fr 1fr", marginTop: 4 }}>
            <Link className="btn btn-orange" href="/apply">수강 신청</Link>
            <Link className="btn" href="/consult">상담 예약</Link>
          </div>
          {nav.map((g) => (
            <section key={g.href}>
              <h2>{g.label}</h2>
              {g.children.map((c) => (
                <Link key={c.href} className="item" href={c.href} aria-current={path === c.href ? "page" : undefined}>{c.label}</Link>
              ))}
            </section>
          ))}
          <h2>전화 문의</h2>
          {site.phones.map((p) => (
            <a key={p.tel} className="item" href={`tel:${p.tel}`}><Icon name="phone" />&nbsp;{p.label}{p.note ? ` (${p.note})` : ""}</a>
          ))}
        </div>
      )}
    </header>
  );
}
