import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section container" style={{ textAlign: "center" }}>
      <h1 className="h-section">찾으시는 페이지가 없습니다</h1>
      <p className="lead" style={{ margin: "12px auto 24px" }}>주소가 바뀌었거나 글이 내려갔을 수 있습니다.</p>
      <Link className="btn" href="/">홈으로 가기</Link>
    </section>
  );
}
