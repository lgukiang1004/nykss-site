"use client";
import { useCallback, useEffect, useState } from "react";
import { YouTube } from "./YouTube";

type Item = { id: string; image_url: string | null; youtube_url: string | null; caption: string | null };

export function Gallery({ items, title }: { items: Item[]; title: string }) {
  const photos = items.filter((i) => i.image_url);
  const videos = items.filter((i) => !i.image_url && i.youtube_url);
  const [idx, setIdx] = useState<number | null>(null);
  const close = useCallback(() => setIdx(null), []);
  const move = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);
  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [idx, close, move]);

  return (
    <>
      {videos.length > 0 && (
        <div className="grid-auto" style={{ marginBottom: 24 }}>
          {videos.map((v) => <div key={v.id}><YouTube url={v.youtube_url!} title={v.caption || title} />{v.caption ? <p style={{ marginTop: 8, fontWeight: 500 }}>{v.caption}</p> : null}</div>)}
        </div>
      )}
      <div className="gallery">
        {photos.map((p, i) => (
          <button key={p.id} onClick={() => setIdx(i)} className="ph ratio-11" style={{ border: 0, padding: 0, cursor: "zoom-in" }} aria-label={`사진 ${i + 1} 크게 보기`}>
            <img src={p.image_url!} alt={p.caption || `${title} 사진 ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {idx !== null && photos[idx] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="사진 크게 보기">
          <div className="lb-top"><span>{idx + 1} / {photos.length}</span><button onClick={close}>닫기</button></div>
          <div className="lb-img" onClick={close}><img src={photos[idx].image_url!} alt={photos[idx].caption || ""} onClick={(e) => e.stopPropagation()} /></div>
          <div className="lb-nav"><button onClick={() => move(-1)}>이전 사진</button><button onClick={() => move(1)}>다음 사진</button></div>
        </div>
      )}
    </>
  );
}
