import { PageHead, SubNav } from "@/components/PageHead";
import { site } from "@/lib/config";
import { getProducts } from "@/lib/data";
import { fmtPrice } from "@/lib/format";
import { libraryMenu } from "@/lib/menus";

export const metadata = { title: "스본스도 용품" };
export const revalidate = 60;

export default async function Products() {
  const products = await getProducts();
  return (
    <>
      <PageHead title="스본스도 용품" lead="구입 문의는 전화나 상담 예약으로 해 주세요." crumbs={[{ label: "스본스도 자료실", href: "/library/videos" }, { label: "용품", href: "/library/products" }]} />
      <SubNav items={libraryMenu} current="/library/products" />
      <section className="section-tight container">
        {products.length ? (
          <div className="grid-auto">
            {products.map((p) => (
              <article key={p.id} className="card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div className="ph ratio-43" style={{ borderRadius: 0 }}>{p.image_url ? <img src={p.image_url} alt={p.name} loading="lazy" /> : null}</div>
                <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                  <h2 style={{ fontSize: "1.375rem" }}>{p.name}</h2>
                  <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.625rem", color: "var(--color-green)" }}>{fmtPrice(p.price)}{p.price_note ? <span className="muted" style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", fontWeight: 400 }}> {p.price_note}</span> : null}</p>
                  {p.description ? <p className="muted" style={{ whiteSpace: "pre-line" }}>{p.description}</p> : null}
                  <a className="btn btn-soft" href={`tel:${site.phones[0].tel}`} style={{ marginTop: "auto" }}>전화로 구입 문의</a>
                </div>
              </article>
            ))}
          </div>
        ) : <p className="empty">용품을 준비하고 있습니다. 필요하신 용품은 <a href={`tel:${site.phones[0].tel}`} style={{ fontWeight: 700 }}>{site.phones[0].label}</a>로 문의해 주세요.</p>}
      </section>
    </>
  );
}
