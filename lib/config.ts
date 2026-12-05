export const site = {
  name: "뉴욕스본스도연구원",
  nameEn: "New York KSS Institute (NYKSS)",
  tagline: "약도, 주사도 없이!",
  description: "몸이 스스로 회복하는 힘을 깨우는 자연치유 스본스도를 뉴욕 플러싱에서 배우고 체험하세요.",
  phones: [
    { label: "718-414-4848", tel: "+17184144848" },
    { label: "718-353-2537", tel: "+17183532537", note: "문필 원장" },
  ],
  address: "170-04 Northern Blvd, Flushing, NY",
  addressNote: "기독뉴스 아카데미 건물",
  mapQuery: "170-04 Northern Blvd, Flushing, NY 11358",
  // 유튜브 채널 주소를 알면 넣으세요. 비워 두면 푸터에 보이지 않습니다.
  youtube: "",
  director: {
    name: "문필 원장",
    titles: "뉴욕스본스도연구원 원장, 스본스도사, 바른체형 건강지도사, 노후생활전문가",
    photo: "/images/about/director-moon.jpg",
  },
};

export const nav = [
  { label: "연구원 소개", href: "/about", children: [
    { label: "연구원 소개", href: "/about" },
    { label: "김세연 교수", href: "/about/professor" },
    { label: "KSNS/KSS 스본스도", href: "/about/ksns" },
    { label: "오시는 길", href: "/contact" },
  ] },
  { label: "수업 안내", href: "/classes", children: [
    { label: "교육과정과 일정", href: "/classes" },
    { label: "수강 신청", href: "/apply" },
    { label: "상담 예약", href: "/consult" },
  ] },
  { label: "스본스도 자료실", href: "/library/videos", children: [
    { label: "스본스도 영상", href: "/library/videos" },
    { label: "스본스도 칼럼", href: "/library/columns" },
    { label: "체험 후기", href: "/library/reviews" },
    { label: "스본스도 용품", href: "/library/products" },
  ] },
  { label: "커뮤니티", href: "/community/notices", children: [
    { label: "공지사항", href: "/community/notices" },
    { label: "자유게시판", href: "/community/free" },
    { label: "사진과 영상", href: "/community/gallery" },
  ] },
];
