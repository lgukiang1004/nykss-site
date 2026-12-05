import Link from "next/link";

export function PageHead({ title, lead, crumbs = [] }: { title: string; lead?: string; crumbs?: { label: string; href: string }[] }) {
  return (
    <div className="page-head">
      <div className="container">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="현재 위치">
            <Link href="/">홈</Link>
            {crumbs.map((c) => <span key={c.href}>/ <Link href={c.href}>{c.label}</Link></span>)}
          </nav>
        )}
        <h1>{title}</h1>
        {lead ? <p>{lead}</p> : null}
      </div>
    </div>
  );
}

export function SubNav({ items, current }: { items: { label: string; href: string }[]; current: string }) {
  return (
    <div className="band-paper">
      <nav className="container subnav" aria-label="하위 메뉴">
        {items.map((i) => <Link key={i.href} href={i.href} aria-current={i.href === current ? "page" : undefined}>{i.label}</Link>)}
      </nav>
    </div>
  );
}
