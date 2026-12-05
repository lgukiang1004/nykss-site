/** 관리자가 쓴 글을 보여 줍니다. 빈 줄로 문단을 나누고, "## 제목"은 소제목, "[사진1]"은 첨부한 사진 자리입니다. */
export function Prose({ body, images = [] }: { body: string | null; images?: string[] }) {
  if (!body) return null;
  const used = new Set<number>();
  const blocks = body.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const out = blocks.map((b, i) => {
    const img = b.match(/^\[사진\s*(\d+)\]$/);
    if (img) {
      const n = Number(img[1]) - 1;
      if (!images[n]) return null;
      used.add(n);
      return <figure key={i}><img src={images[n]} alt="" loading="lazy" /></figure>;
    }
    if (b.startsWith("## ")) return <h2 key={i}>{b.slice(3)}</h2>;
    return <p key={i} className="pre">{b}</p>;
  });
  const rest = images.filter((_, i) => !used.has(i));
  return (
    <div className="prose">
      {out}
      {rest.map((src) => <figure key={src}><img src={src} alt="" loading="lazy" /></figure>)}
    </div>
  );
}
