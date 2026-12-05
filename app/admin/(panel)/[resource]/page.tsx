import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";
import { fmtPrice, fmtShort } from "@/lib/format";

export default async function List({ params, searchParams }: { params: Promise<{ resource: string }>; searchParams: Promise<{ q?: string; f?: string; deleted?: string; page?: string }> }) {
  const { resource } = await params;
  const sp = await searchParams;
  const res = getResource(resource);
  if (!res) notFound();
  const { db } = await requireAdmin();
  const pageSize = 50, page = Math.max(1, Number(sp.page) || 1);

  let query = db.from(res.table).select("*", { count: "exact" });
  for (const [k, v] of Object.entries(res.fixed ?? {})) query = query.eq(k, v);
  if (res.filter && sp.f) query = query.eq(res.filter.name, sp.f);
  if (sp.q && res.searchable?.length) query = query.or(res.searchable.map((c) => `${c}.ilike.%${sp.q!.replace(/[%,()]/g, "")}%`).join(","));
  for (const o of res.order) query = query.order(o.column, { ascending: o.ascending, nullsFirst: false });
  const { data: rows = [], count } = await query.range((page - 1) * pageSize, page * pageSize - 1);

  const relCols = res.list.filter((c) => c.type === "relation");
  const relMaps: Record<string, Record<string, string>> = {};
  for (const col of relCols) {
    const field = res.fields.find((f) => f.name === col.name);
    if (!field?.relation) continue;
    const { data } = await db.from(field.relation.table).select(`id, ${field.relation.label}`);
    relMaps[col.name] = Object.fromEntries(((data ?? []) as unknown as Record<string, string>[]).map((d) => [d.id, d[field.relation!.label]]));
  }
  let filterOptions: { id: string; label: string }[] = [];
  if (res.filter) {
    const { data } = await db.from(res.filter.relation.table).select(`id, ${res.filter.relation.label}`).order(res.filter.relation.order || "id");
    filterOptions = ((data ?? []) as unknown as Record<string, string>[]).map((d) => ({ id: d.id, label: d[res.filter!.relation.label] }));
  }

  const show = (row: Record<string, unknown>, col: (typeof res.list)[number]) => {
    const v = row[col.name];
    if (col.type === "bool") return v ? "예" : "";
    if (col.type === "date") return fmtShort(v as string);
    if (col.type === "datetime") return v ? new Date(v as string).toLocaleString("ko-KR", { timeZone: "America/New_York", dateStyle: "short", timeStyle: "short" }) : "";
    if (col.type === "relation") return relMaps[col.name]?.[v as string] ?? "";
    if (col.type === "price") return fmtPrice(v as number);
    return String(v ?? "");
  };
  const total = count ?? 0, pages = Math.ceil(total / pageSize);
  const qs = (p: number) => `?${new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), ...(sp.f ? { f: sp.f } : {}), page: String(p) })}`;

  return (
    <>
      <h1>{res.label}</h1>
      {sp.deleted ? <p className="ok-box" style={{ margin: "12px 0", padding: 14 }}>삭제했습니다.</p> : null}
      {res.help ? <p className="admin-help" style={{ marginTop: 12 }}>{res.help}</p> : null}
      <div className="admin-toolbar">
        <form style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {res.filter ? (
            <select name="f" defaultValue={sp.f ?? ""} className="select" style={{ width: "auto", minWidth: 180 }} aria-label={res.filter.label}>
              <option value="">{res.filter.label}: 전체</option>
              {filterOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          ) : null}
          {res.searchable ? <input name="q" defaultValue={sp.q ?? ""} placeholder="검색어" className="input" style={{ width: 200 }} aria-label="검색어" /> : null}
          {res.filter || res.searchable ? <button className="btn btn-soft btn-sm" style={{ minHeight: 56 }}>찾기</button> : null}
        </form>
        {res.canCreate !== false ? <Link className="btn" href={`/admin/${res.key}/new`}>새 {res.item} 만들기</Link> : null}
      </div>
      <p className="muted" style={{ marginBottom: 10 }}>모두 {total}건</p>
      {rows && rows.length ? (
        <>
          <table className="admin-table">
            <thead><tr>{res.list.map((c) => <th key={c.name}>{c.label}</th>)}</tr></thead>
            <tbody>
              {(rows as Record<string, unknown>[]).map((row) => (
                <tr key={row.id as string}>
                  {res.list.map((c, i) => (
                    <td key={c.name}>{i === 0 ? <Link className="rowlink" href={`/admin/${res.key}/${row.id}`}>{show(row, c) || "(제목 없음)"}</Link> : show(row, c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="admin-cards">
            {(rows as Record<string, unknown>[]).map((row) => (
              <Link key={row.id as string} href={`/admin/${res.key}/${row.id}`}>
                <strong style={{ color: "var(--color-green)" }}>{show(row, res.list[0]) || "(제목 없음)"}</strong>
                <span className="muted" style={{ display: "block", fontSize: "var(--text-sm)" }}>{res.list.slice(1).map((c) => { const v = show(row, c); return v ? `${c.label}: ${v}` : ""; }).filter(Boolean).join(" / ")}</span>
              </Link>
            ))}
          </div>
          {pages > 1 && (
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => <Link key={p} href={qs(p)} className={`btn btn-sm ${p === page ? "" : "btn-soft"}`}>{p}</Link>)}
            </div>
          )}
        </>
      ) : <p className="empty">아직 없습니다.</p>}
    </>
  );
}
