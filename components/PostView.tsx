import Link from "next/link";
import type { Post } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { Prose } from "./Prose";
import { YouTube } from "./YouTube";

export function PostList({ posts, base, empty }: { posts: Post[]; base: string; empty: string }) {
  if (!posts.length) return <p className="empty">{empty}</p>;
  return (
    <div className="list-rows">
      {posts.map((p) => (
        <Link key={p.id} href={`${base}/${p.id}`} style={{ flexWrap: "wrap" }}>
          <span style={{ fontWeight: 500, minWidth: 0 }}>{p.is_pinned ? <span className="pin">[중요]</span> : null}{p.title}</span>
          <span className="date">{p.author_name ? `${p.author_name}, ` : ""}{fmtDate(p.created_at)}</span>
        </Link>
      ))}
    </div>
  );
}

export function PostDetail({ post, back, backLabel }: { post: Post; back: string; backLabel: string }) {
  return (
    <article className="section-tight container" style={{ maxWidth: 820 }}>
      <p className="label">{post.author_name} · {fmtDate(post.created_at)}</p>
      {post.image_url ? <div className="ph" style={{ borderRadius: "var(--radius)", margin: "20px 0" }}><img src={post.image_url} alt="" style={{ height: "auto" }} /></div> : null}
      {post.youtube_url ? <div style={{ margin: "20px 0" }}><YouTube url={post.youtube_url} title={post.title} /></div> : null}
      <div style={{ marginTop: 16 }}><Prose body={post.body} /></div>
      <Link className="btn btn-soft" href={back} style={{ marginTop: 32 }}>{backLabel}</Link>
    </article>
  );
}
