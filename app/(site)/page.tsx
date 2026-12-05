import Link from "next/link";
import { SessionCard } from "@/components/SessionCard";
import { YouTube } from "@/components/YouTube";
import { site } from "@/lib/config";
import { getAlbums, getColumns, getCourses, getFeaturedVideos, getPosts, getSessions, getVideoCategories, getVideoCounts } from "@/lib/data";
import { fmtShort } from "@/lib/format";
import { Icon } from "@/components/Icon";

export const revalidate = 60;

export default async function Home() {
  const [sessions, courses, notices, cats, counts, videos, columns, reviews, albums] = await Promise.all([
    getSessions(), getCourses(), getPosts("notice", 4), getVideoCategories(), getVideoCounts(), getFeaturedVideos(), getColumns(), getPosts("review", 6), getAlbums(),
  ]);
  const courseById = Object.fromEntries(courses.map((c) => [c.id, c]));
  const textReviews = reviews.filter((r) => r.body && !r.youtube_url).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="kicker" style={{ color: "var(--color-orange)" }}>뉴욕 플러싱 자연치유 교육</p>
            <h1 style={{ marginTop: 10 }}>{site.tagline}</h1>
            <p className="sub">창조주께서 넣어 주신 회복의 힘을 깨워 몸과 마음의 활기를 되찾으세요.</p>
            <div className="actions">
              <Link className="btn btn-orange" href="/apply">수강 신청하기</Link>
              <Link className="btn btn-line" href="/consult">상담 예약하기</Link>
            </div>
            <p style={{ marginTop: 22, color: "var(--color-on-green-2)" }}>
              전화 문의 <a className="nowrap" href={`tel:${site.phones[0].tel}`} style={{ color: "var(--color-on-green)", fontWeight: 700 }}>{site.phones[0].label}</a>
              {" / "}<a className="nowrap" href={`tel:${site.phones[1].tel}`} style={{ color: "var(--color-on-green)", fontWeight: 700 }}>{site.phones[1].label}</a>
            </p>
          </div>
          <figure>
            <div className="ph ratio-43"><img src="/images/site/practice-class.jpg" alt="연구원에서 스본스도 실습을 하는 모습" /></div>
            <figcaption>뉴욕스본스도연구원 실습 시간</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-tight container" id="classes">
        <div className="row-head">
          <div>
            <h2 className="h-section">교육과정과 수업 일정</h2>
            <p className="lead" style={{ marginTop: 6 }}>초급반에서 시작해 통합고급반으로 정규과정을 마칩니다.</p>
          </div>
          <Link className="more" href="/classes">전체 일정 보기</Link>
        </div>
        <div className="grid-auto">
          {sessions.slice(0, 3).map((s) => <SessionCard key={s.id} s={s} course={s.course_id ? courseById[s.course_id] : undefined} />)}
          <div className="card" style={{ padding: 26, background: "var(--color-orange-soft)", border: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="kicker">통합고급반 수강생 전원 특전</p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", lineHeight: 1.4 }}>원장 직접 1:1 스도 체험 2회</p>
            <p>초급 12시간과 통합고급 16시간, 총 28시간 정규과정을 마치면 수료증을 드립니다. 수료 후에도 월례회에서 계속 연습합니다.</p>
          </div>
        </div>
      </section>

      <section className="container section-tight" style={{ paddingTop: 0 }}>
        <div className="card" style={{ padding: "22px clamp(18px, 3vw, 32px)" }}>
          <div className="row-head" style={{ marginBottom: 8 }}>
            <h2 className="h-title">공지사항</h2>
            <Link className="more" href="/community/notices">더보기</Link>
          </div>
          <div className="list-rows" style={{ borderTopWidth: 1, borderTopColor: "var(--color-rule)" }}>
            {notices.map((n) => (
              <Link key={n.id} href={`/community/notices/${n.id}`}>
                <span>{n.is_pinned ? <span className="pin">[중요]</span> : null}{n.title}</span>
                <span className="date">{fmtShort(n.created_at)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-paper" id="videos">
        <div className="container">
          <div className="row-head">
            <div>
              <h2 className="h-section">아픈 곳으로 영상을 찾아보세요</h2>
              <p className="lead" style={{ marginTop: 6 }}>부위를 누르면 그 부위 영상만 모아서 보여 드립니다.</p>
            </div>
            <Link className="more" href="/library/videos">영상 전체 보기</Link>
          </div>
          <div className="grid-auto-sm">
            {cats.map((c) => (
              <Link key={c.id} href={`/library/videos/${c.slug}`} className="card" style={{ padding: "16px 18px", minHeight: 88, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
                <span style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-green)" }}>{c.name}</span>
                <span className="muted" style={{ fontSize: "var(--text-sm)" }}>영상 {counts[c.id] || 0}개</span>
              </Link>
            ))}
          </div>
          {videos.length > 0 && (
            <div className="grid-auto" style={{ marginTop: 36 }}>
              {videos.slice(0, 3).map((v) => (
                <div key={v.id}><YouTube url={v.youtube_url} title={v.title} /><p style={{ marginTop: 10, fontWeight: 500 }}>{v.title}</p></div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section container" id="about">
        <div className="split">
          <div className="ph ratio-43" style={{ borderRadius: "var(--radius)" }}><img src="/images/about/professor-kim.jpg" alt="김세연 교수" /></div>
          <div>
            <h2 className="h-section">40년 넘게 다듬어 온 자연치유</h2>
            <p className="lead" style={{ margin: "12px 0 24px" }}>약이나 수술에만 기대지 않고, 하나님께서 설계하신 몸의 질서와 회복 원리를 따릅니다.</p>
            <dl className="facts">
              <div><dt>창시자</dt><dd>김세연 교수 (1946~2020), KSNS와 스본스도를 창안</dd></div>
              <div><dt>개원</dt><dd>2025년 1월 뉴욕 플러싱</dd></div>
              <div><dt>수료</dt><dd>초급반 3기, 중급반 1기 배출</dd></div>
              <div><dt>장소</dt><dd>{site.address}</dd></div>
            </dl>
            <div className="card" style={{ marginTop: 18, padding: "16px 20px", display: "flex", gap: 16, alignItems: "center" }}>
              <img src={site.director.photo} alt="문필 원장" width={84} height={84} style={{ borderRadius: "50%", objectFit: "cover", flex: "none" }} />
              <div>
                <p className="label">수업 지도</p>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.375rem" }}>{site.director.name}</p>
                <p className="muted" style={{ fontSize: "var(--text-sm)" }}>{site.director.titles}</p>
              </div>
            </div>
            <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link className="btn btn-soft btn-sm" href="/about">연구원 소개</Link>
              <Link className="btn btn-soft btn-sm" href="/about/professor">김세연 교수</Link>
              <Link className="btn btn-soft btn-sm" href="/about/ksns">스본스도란</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-paper">
        <div className="container">
          <div className="row-head"><h2 className="h-section">스본스도 칼럼</h2><Link className="more" href="/library/columns">칼럼 전체 보기</Link></div>
          <div className="grid-auto">
            {columns.slice(0, 3).map((c) => (
              <Link key={c.id} href={`/library/columns/${c.id}`} className="card" style={{ overflow: "hidden" }}>
                <div className="ph ratio-169" style={{ borderRadius: 0 }}>{c.cover_url ? <img src={c.cover_url} alt="" loading="lazy" /> : null}</div>
                <div style={{ padding: "20px 22px 24px" }}>
                  <h3 style={{ fontSize: "1.25rem", lineHeight: 1.5 }}>{c.title}</h3>
                  {c.summary ? <p className="muted" style={{ marginTop: 8, fontSize: "var(--text-sm)" }}>{c.summary}</p> : null}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {textReviews.length > 0 && (
        <section className="section container">
          <div style={{ background: "var(--color-orange-soft)", borderRadius: "var(--radius)", padding: "clamp(22px, 4vw, 44px)" }}>
            <div className="row-head"><h2 className="h-section">체험 후기</h2><Link className="more" href="/library/reviews" style={{ color: "var(--color-orange-ink)" }}>후기 더보기</Link></div>
            <div className="grid-auto">
              {textReviews.map((r) => (
                <Link key={r.id} href={`/library/reviews#${r.id}`} style={{ background: "var(--color-card)", borderRadius: "var(--radius-sm)", padding: 22, display: "block" }}>
                  <p style={{ fontWeight: 700, fontSize: "1.1875rem", lineHeight: 1.5 }}>{r.title}</p>
                  <p className="muted" style={{ marginTop: 8, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{r.body}</p>
                  <p style={{ marginTop: 12, fontWeight: 500, fontSize: "var(--text-sm)" }}>{r.author_name}</p>
                </Link>
              ))}
            </div>
            <p style={{ marginTop: 18, fontSize: "var(--text-sm)", color: "var(--color-ink-2)" }}>체험 후기는 개인의 경험이며 의학적 진단과 치료를 대신하지 않습니다.</p>
          </div>
        </section>
      )}

      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="row-head"><h2 className="h-section">함께한 시간들</h2><Link className="more" href="/community/gallery">사진과 영상 전체 보기</Link></div>
        <div className="grid-auto">
          {albums.slice(0, 3).map((a) => (
            <Link key={a.id} href={`/community/gallery/${a.id}`}>
              <div className="ph ratio-43">{a.cover_url ? <img src={a.cover_url} alt="" loading="lazy" /> : null}</div>
              <p style={{ marginTop: 10, fontWeight: 700 }}>{a.title}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="band-green section" id="visit">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2 className="h-section">플러싱에서 뵙겠습니다</h2>
            <dl className="facts" style={{ marginTop: 24 }}>
              <div><dt>전화</dt><dd style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", lineHeight: 1.5 }}>
                {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} style={{ display: "block" }}>{p.label}</a>)}
              </dd></div>
              <div><dt>주소</dt><dd>{site.address}</dd></div>
            </dl>
            <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link className="btn btn-orange" href="/consult">상담 예약하기</Link>
              <Link className="btn btn-line" href="/contact"><Icon name="map" />오시는 길</Link>
            </div>
          </div>
          <div className="ph" style={{ minHeight: 320, borderRadius: "var(--radius)" }}>
            <iframe title="뉴욕스본스도연구원 지도" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
