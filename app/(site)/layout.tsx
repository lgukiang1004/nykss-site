import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCta } from "@/components/MobileCta";
import { isPreview } from "@/lib/data";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="has-mobile-cta">
      <a href="#main" className="visually-hidden">본문으로 건너뛰기</a>
      {isPreview ? <div className="preview-banner">미리보기 모드: 데이터베이스(Supabase)를 연결하기 전이라 처음 내용만 보여 줍니다.</div> : null}
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileCta />
    </div>
  );
}
