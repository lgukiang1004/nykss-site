import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Prose } from "@/components/Prose";
import { getColumn, getColumns } from "@/lib/data";
import { fmtDate } from "@/lib/format";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const c = await getColumn((await params).id);
  return c ? { title: c.title, description: c.summary ?? undefined, openGraph: { images: c.cover_url ? [c.cover_url] : [] } } : {};
}

export default async function ColumnPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getColumn(id);
  if (!c) notFound();
  const others = (await getColumns()).filter((x) => x.id !== c.id).slice(0, 3);
  return (
    <>
      <PageHead title={c.title} lead={fmtDate(c.published_at)} crumbs={[{ label: "칼럼", href: "/library/columns" }]} />
      <article className="section-tight container" style={{ maxWidth: 820 }}>
        {c.cover_url ? <div className="ph" style={{ borderRadius: "var(--radius)", marginBottom: 28 }}><img src={c.cover_url} alt="" style={{ height: "auto" }} /></div> : null}
        <Prose body={c.body} images={c.images} />
        {c.author ? <p style={{ marginTop: 32, paddingTop: 16, borderTop: "1px solid var(--color-rule)", fontWeight: 500 }}>{c.author}</p> : null}
      </article>
      {others.length > 0 && (
        <section className="section band-paper">
          <div className="container">
            <h2 className="h-title">다른 칼럼</h2>
            <div className="list-rows" style={{ marginTop: 12 }}>
              {others.map((o) => <Link key={o.id} href={`/library/columns/${o.id}`}><span style={{ fontWeight: 500 }}>{o.title}</span><span className="date">{fmtDate(o.published_at)}</span></Link>)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
