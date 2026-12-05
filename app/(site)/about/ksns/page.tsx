import Link from "next/link";
import { PageHead, SubNav } from "@/components/PageHead";
import { YouTube } from "@/components/YouTube";
import { aboutMenu } from "@/lib/menus";

export const metadata = { title: "KSNS/KSS 스본스도" };

const groups: [string, string][] = [
  ["관절과 근골격계", "발목 통증, 관절염, 오다리와 안짱다리, 섬유근통, 오십견, 골프 엘보, 통풍, 고관절 통증, 무릎 통증, 허리 통증, 요추 디스크, 목 통증, 족저근막염, 천장관절 통증, 척추측만증, 협착"],
  ["소화기", "변비, 설사, 식도염, 치질, 과민성 대장 증후군, 위 질환"],
  ["호흡기", "알레르기, 천식, 기관지염, 만성 기침"],
  ["신경계", "두통, 현기증, 귀 울림, 안면 신경 마비, 편두통, 다발성 경화증"],
  ["기타", "만성 피로, 당뇨병, 내향성 발톱, 갱년기 증상, 비뇨기 질환, 정맥류"],
];

export default function Ksns() {
  return (
    <>
      <PageHead title="KSNS/KSS 스본스도" lead="발가락과 무의식 신경계에서 시작하는 자연 치유 요법" crumbs={[{ label: "연구원 소개", href: "/about" }, { label: "KSNS/KSS 스본스도", href: "/about/ksns" }]} />
      <SubNav items={aboutMenu} current="/about/ksns" />
      <section className="section container">
        <div className="split" style={{ alignItems: "start" }}>
          <div className="prose">
            <p>KSNS(Kim&rsquo;s Safety Nervous System)는 김세연 교수가 40년 이상 연구하고 발전시킨 독자적인 자연 치유 요법입니다. 그의 치유 방법은 유럽 과학예술 아카데미에서 노벨상 후보로 추천될 만큼 그 가치를 인정받았습니다.</p>
            <h2>핵심 원리: 발가락과 무의식 신경계</h2>
            <p>김세연 교수는 발가락 관절의 균형이 신체 건강의 기초라고 강조합니다. 발가락의 미세한 불균형이 자세와 보행에 영향을 미쳐 전신에 연쇄 반응을 일으키고, 이는 여러 관절 문제와 내부 질환으로 이어질 수 있습니다.</p>
            <p>KSNS는 &lsquo;무의식적 신경계&rsquo;라는 개념을 중요하게 다룹니다. 뇌가 인식하거나 통제할 수 없는 신경계로, 위험 상황에서 몸을 자동으로 보호하는 역할을 합니다. KSNS 관리는 이 무의식 신경계를 활성화하여 몸 스스로 치유 과정을 시작하도록 돕습니다.</p>
          </div>
          <div className="ph" style={{ aspectRatio: "1023 / 1290", borderRadius: "var(--radius)" }}><img src="/images/about/ksns-conditions.jpg" alt="KSNS 요법으로 관리하는 증상 위치를 표시한 인체 그림" /></div>
        </div>
      </section>
      <section className="section band-paper">
        <div className="container">
          <h2 className="h-section">관리 과정: 스본과 스도</h2>
          <div className="grid-auto" style={{ marginTop: 24 }}>
            <div className="card" style={{ padding: 26 }}><p className="kicker">1단계</p><h3 className="h-title" style={{ marginTop: 4 }}>스본 (SBON)</h3><p style={{ marginTop: 10 }}>문제의 근본 원인을 찾아내는 평가 방법입니다. &lsquo;있는 그대로 보는 것&rsquo;을 뜻하며 문제의 핵심을 파악하는 데 중점을 둡니다.</p></div>
            <div className="card" style={{ padding: 26 }}><p className="kicker">2단계</p><h3 className="h-title" style={{ marginTop: 4 }}>스도 (SDO)</h3><p style={{ marginTop: 10 }}>스본 결과를 바탕으로 하는 관리 방법입니다. &lsquo;스스로 치유하는 것&rsquo;을 뜻하며 인대, 힘줄, 근육에 있는 KSNS 지점을 자극해 신경계와 혈액계의 균형을 맞춥니다.</p></div>
            <div className="card" style={{ padding: 26 }}><p className="kicker">세션 안내</p>
              <dl className="facts" style={{ marginTop: 10, borderTopWidth: 1, borderTopColor: "var(--color-rule)" }}>
                <div><dt>시간</dt><dd>한 세션 60~90분</dd></div>
                <div><dt>휴식</dt><dd>세션 중 10~15분씩 쉬며 몸이 스스로 정렬되도록 합니다</dd></div>
                <div><dt>느낌</dt><dd>일반 마사지와 달리 지점을 누를 때 약간의 통증이 있을 수 있습니다</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <h2 className="h-section">관리하는 증상의 예</h2>
        <dl className="facts" style={{ marginTop: 20 }}>
          {groups.map(([k, v]) => <div key={k}><dt>{k}</dt><dd style={{ fontWeight: 400 }}>{v}</dd></div>)}
        </dl>
        <div className="notice-box" style={{ marginTop: 20 }}>이 내용은 일반적인 정보이며 특정 질환에 대한 의학적 진단이나 치료를 대체할 수 없습니다. 관리를 시작하기 전에 반드시 전문가와 상담하시기 바랍니다.</div>
        <h2 className="h-title" style={{ marginTop: 40 }}>KSNS 소개 영상</h2>
        <div className="grid-auto" style={{ marginTop: 16 }}>
          <div><YouTube url="LScRIMloZzQ" title="KSNS 소개" /><p style={{ marginTop: 8, fontWeight: 500 }}>KSNS 이론 강의 0편</p></div>
          <div><YouTube url="DMfetAXZhuc" title="KSNS 1-1" /><p style={{ marginTop: 8, fontWeight: 500 }}>KSNS 이론 강의 1-1</p></div>
        </div>
        <Link className="btn btn-soft" href="/library/videos/ksns-theory" style={{ marginTop: 20 }}>KSNS 이론 영상 모두 보기</Link>
      </section>
    </>
  );
}
