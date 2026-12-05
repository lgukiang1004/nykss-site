import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { site } from "@/lib/config";
import { aboutMenu } from "@/lib/menus";

export const metadata = { title: "연구원 소개" };

export default function About() {
  return (
    <>
      <PageHead title="뉴욕스본스도연구원 소개" lead="약도 주사도 없이 창조주가 주신 회복 능력을 일깨우는 치유와 회복의 사역입니다." crumbs={[{ label: "연구원 소개", href: "/about" }]} />
      <SubNav items={aboutMenu} current="/about" />
      <section className="section container">
        <div className="split" style={{ alignItems: "start" }}>
          <div className="stack">
            <p className="lead">KSS 뉴욕스본스도연구원은 약이나 주사, 수술 대신 창조주가 창조하신 우리 몸의 회복 능력을 다시 활성화하는 스본스도 치유법을 통해 건강한 삶을 되찾는 길을 제시합니다.</p>
            <p>2025년 1월 뉴욕 플러싱에서 개원한 뉴욕스본스도연구원은 초급반 3기와 중급반 1기를 배출했으며, 2026년 12월부터 정규과정의 마지막 단계인 통합고급반을 시작했습니다.</p>
          </div>
          <div className="ph ratio-43" style={{ borderRadius: "var(--radius)" }}><img src="/images/site/practice-class.jpg" alt="연구원 수업 모습" /></div>
        </div>
      </section>

      <section className="section band-paper">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2 className="h-section">스본스도란 무엇인가요?</h2>
            <p style={{ marginTop: 16 }}>스본스도는 약물이나 주사 없이 우리 몸이 스스로 고치는 원리를 바탕으로 합니다. 몸을 자동으로 움직이는 무의식 신경(KSNS)에 대한 깊은 이해를 바탕으로 통증 완화를 돕고, 몸의 균형을 되찾아 건강을 증진시키는 자연치유법입니다.</p>
            <p style={{ marginTop: 12 }}>연구원에서는 김세연 교수의 이해하기 쉬운 동영상 강의와 실습을 통해 스본스도의 기초를 탄탄하게 다질 수 있도록 돕고 있습니다.</p>
            <Link className="btn btn-soft" href="/about/ksns" style={{ marginTop: 20 }}>KSNS/KSS 스본스도 자세히 보기</Link>
          </div>
          <div className="card" style={{ padding: 26 }}>
            <h3 className="h-title">수강생들이 전하는 이야기</h3>
            <ul style={{ margin: "14px 0 0", paddingLeft: 20, display: "grid", gap: 8, fontWeight: 500 }}>
              <li>&ldquo;7년 만에 무릎 꿇고 기도했어요.&rdquo;</li>
              <li>&ldquo;지팡이 없이 걷고, 진통제를 끊었습니다.&rdquo;</li>
              <li>&ldquo;뿌옇던 시야가 밝아지고 별이 보였습니다!&rdquo;</li>
            </ul>
            <p className="muted" style={{ marginTop: 14, fontSize: "var(--text-sm)" }}>개인의 경험이며 의학적 진단과 치료를 대신하지 않습니다.</p>
            <Link className="more" href="/library/reviews" style={{ display: "inline-block", marginTop: 14 }}>체험 후기 보기</Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="h-section">교육 과정 안내</h2>
        <p className="lead" style={{ marginTop: 8 }}>체계적인 교육 과정을 통해 스본스도 전문가를 양성하고 있습니다.</p>
        <div className="grid-auto" style={{ marginTop: 24 }}>
          <div className="card" style={{ padding: 24 }}><h3 className="h-title">주요 학습 내용</h3>
            <ul style={{ margin: "12px 0 0", paddingLeft: 20, display: "grid", gap: 6 }}>
              <li>만성통증, O다리와 X다리 교정</li><li>족저근막염, 통풍 관리법</li><li>KSS 자연치유 원리와 건강하게 걷는 법</li><li>스본 종류, 스도 포인트 적용</li><li>주요 근육군 해부학 이해</li><li>체형 측정과 바른 자세 관리법</li>
            </ul>
          </div>
          <div className="card" style={{ padding: 24 }}><h3 className="h-title">등록하시면</h3>
            <p style={{ marginTop: 12 }}>모든 분께 KSS 동영상 320편과 해부학 영상(USB 128GB)을 드리며, 초급반 수료 후에는 연구원 평생회원 자격이 주어집니다.</p>
            <Link className="btn" href="/classes" style={{ marginTop: 18 }}>교육과정과 일정 보기</Link>
          </div>
          <div className="card" style={{ padding: 24, display: "flex", gap: 16, alignItems: "center" }}>
            <img src={site.director.photo} alt="문필 원장" width={96} height={96} style={{ borderRadius: "50%", objectFit: "cover", flex: "none" }} />
            <div><p className="label">강사</p><p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.375rem" }}>{site.director.name}</p><p className="muted" style={{ fontSize: "var(--text-sm)" }}>{site.director.titles}</p></div>
          </div>
        </div>
      </section>

      <section className="section band-paper">
        <div className="container split">
          <div className="ph" style={{ borderRadius: "var(--radius)", background: "white" }}><img src="/images/site/logo-meaning.jpg" alt="로고 설명: 나뭇잎과 손은 자연치유, 지구본과 신경은 반중력 무의식 신경구조, 발은 건강의 중심" style={{ objectFit: "contain" }} /></div>
          <div className="stack">
            <h2 className="h-section">로고에 담은 뜻</h2>
            <p>초록빛 나뭇잎과 손은 자연치유와 생명의 근원을, 원형은 지구와 중력을 뜻하여 인체를 지탱하는 반중력 무의식 신경 구조를 상징합니다. 신경망 모양은 몸이 스스로 균형을 이루고 치유되는 섭리를, 주황빛 발은 회복의 출발점인 건강의 중심을 나타냅니다.</p>
            <dl className="facts">
              <div><dt>비전</dt><dd>하나님이 창조하신 몸의 자가치유 능력을 회복시키는 사명을 감당합니다.</dd></div>
              <div><dt>사명</dt><dd>몸과 마음이 함께 치유되고, 개인과 가정이 건강하게 세워지며, 사회 전체가 회복되는 것을 비전으로 삼습니다.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="h-section">사회 공헌 활동</h2>
        <p style={{ marginTop: 14, maxWidth: "68ch" }}>뉴욕스본스도연구원은 앞으로도 무료 체험회를 꾸준히 열어 스본스도 치유법을 널리 알릴 예정입니다. 또한 장애인과 독거 어르신을 위한 봉사 활동은 물론, 해외 단기선교 등 불우한 이웃을 섬기는 사역도 함께 진행하여 지역 사회와 세계에 기여하겠습니다.</p>
        <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link className="btn btn-orange" href="/apply">수강 신청하기</Link>
          <a className="btn btn-line" style={{ color: "var(--color-green)" }} href={`tel:${site.phones[1].tel}`}>신청과 문의 {site.phones[1].label}</a>
        </div>
      </section>
    </>
  );
}
