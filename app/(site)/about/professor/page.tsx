import { PageHead, SubNav } from "@/components/PageHead";
import { aboutMenu } from "@/lib/menus";

export const metadata = { title: "김세연 교수 소개" };

export default function Professor() {
  return (
    <>
      <PageHead title="김세연 교수 소개" lead="KSNS를 발견하고 스본스도(KSS)를 창안한 자연의학자" crumbs={[{ label: "연구원 소개", href: "/about" }, { label: "김세연 교수", href: "/about/professor" }]} />
      <SubNav items={aboutMenu} current="/about/professor" />
      <section className="section container">
        <div className="split" style={{ alignItems: "start" }}>
          <div className="ph ratio-43" style={{ borderRadius: "var(--radius)" }}><img src="/images/about/professor-kim.jpg" alt="김세연 교수" /></div>
          <dl className="facts">
            <div><dt>1946년</dt><dd>9월 19일 서울 돈암동 출생</dd></div>
            <div><dt>1972년</dt><dd>독일로 이주, 쾰른에 거주하며 독일 국적 취득</dd></div>
            <div><dt>1980년대 초</dt><dd>기계공학자의 길을 접고 아내의 권유로 자연의학(피부 연구)에 입문</dd></div>
            <div><dt>2012년</dt><dd>『새로 발견된 자연의학의 이론과 실습 K.S.S.』 독일어판 출간, 유럽과학예술아카데미에서 노벨 의학상 후보로 추천</dd></div>
            <div><dt>2017년</dt><dd>유튜브 채널 &lsquo;NewKSNS&rsquo; 개설, 450여 개의 이론과 실습 영상 공개</dd></div>
            <div><dt>2018년</dt><dd>같은 책 한국어판 출간</dd></div>
            <div><dt>2019년</dt><dd>러시아 상트페테르부르크 대학 명예교수 임명</dd></div>
            <div><dt>2020년</dt><dd>8월 1일 향년 74세로 별세</dd></div>
          </dl>
        </div>
      </section>
      <section className="section band-paper">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2 className="h-section">KSNS의 발견</h2>
          <div className="prose" style={{ marginTop: 16 }}>
            <p>고객들의 피부 관리를 하던 중, 통증과 질병이 호전되는 현상을 공학적으로 분석하여 인체의 항상성과 건강을 스스로 보호하고 조절하는 &lsquo;몸을 보호하는 무의식 신경 구조(KSNS, Koreaner Kim&rsquo;s Schutz Nerven System)&rsquo;를 발견했습니다.</p>
            <p>KSNS 이론을 바탕으로 질병의 근본 원인을 찾는 &lsquo;스본(Sbon)&rsquo;과 몸의 자연 치유력을 회복시키는 &lsquo;스도(Sdo)&rsquo;로 구성된 KSS(Koreaner Kim&rsquo;s Sbon Sdo) 방법을 창안했습니다.</p>
          </div>
        </div>
      </section>
      <section className="section container">
        <h2 className="h-section">자료</h2>
        <div className="grid-auto" style={{ marginTop: 20 }}>
          {[["/images/about/prof-honorary.jpg", "러시아 대학 명예교수"], ["/images/about/prof-book.jpg", "김세연 교수 저서 (한국어판)"], ["/images/about/prof-letter.jpg", "독일 의학박사 Karl Vielhaber"]].map(([src, cap]) => (
            <figure key={src} style={{ margin: 0 }}>
              <div className="ph" style={{ aspectRatio: "3 / 4" }}><img src={src} alt={cap} loading="lazy" style={{ objectFit: "contain", background: "white" }} /></div>
              <figcaption style={{ marginTop: 8, fontWeight: 500 }}>{cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
