"use client";
import { useState } from "react";
import { youtubeId, ytThumb } from "@/lib/youtube";

export function YouTube({ url, title }: { url: string; title: string }) {
  const id = youtubeId(url);
  const [play, setPlay] = useState(false);
  if (!id) return null;
  return (
    <div className="yt">
      {play ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setPlay(true)} aria-label={`영상 재생: ${title}`}>
          <img src={ytThumb(id)} alt="" loading="lazy" />
          <span className="play"><svg width="30" height="30" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>
        </button>
      )}
    </div>
  );
}
