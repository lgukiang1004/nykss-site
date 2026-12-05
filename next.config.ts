import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  experimental: { serverActions: { bodySizeLimit: "25mb" } },
  async redirects() {
    // 예전 구글 사이트 주소로 들어오는 분들을 새 페이지로 안내합니다.
    const list = [
      { source: "/home", destination: "/", permanent: true },
      { source: "/뉴욕스본스도연구원", destination: "/about", permanent: true },
      { source: "/뉴욕스본스도연구원/뉴욕스본스도연구원-소개", destination: "/about", permanent: true },
      { source: "/뉴욕스본스도연구원/김세연-교수-소개", destination: "/about/professor", permanent: true },
      { source: "/뉴욕스본스도연구원/ksnskss-스본스도", destination: "/about/ksns", permanent: true },
      { source: "/스본스도-자료실", destination: "/library/videos", permanent: true },
      { source: "/스본스도-자료실/스본스도-영상/:path*", destination: "/library/videos", permanent: true },
      { source: "/스본스도-자료실/스본스도-칼럼/:path*", destination: "/library/columns", permanent: true },
      { source: "/스본스도-자료실/스본스도-체험-후기", destination: "/library/reviews", permanent: true },
      { source: "/스본스도-자료실/스본스도-용품", destination: "/library/products", permanent: true },
      { source: "/커뮤니티", destination: "/community/notices", permanent: true },
      { source: "/커뮤니티/공지사항", destination: "/community/notices", permanent: true },
      { source: "/커뮤니티/자유게시판", destination: "/community/free", permanent: true },
      { source: "/커뮤니티/사진/:path*", destination: "/community/gallery", permanent: true },
      { source: "/커뮤니티/영상", destination: "/community/gallery", permanent: true },
    ];
    return list.flatMap((r) => { const enc = encodeURI(r.source).replace(/%3A/gi, ":"); return enc === r.source ? [r] : [r, { ...r, source: enc }]; });
  },
};
export default nextConfig;
