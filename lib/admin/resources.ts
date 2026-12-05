// 관리자 화면에서 다루는 항목들의 정의입니다. 칸을 더하거나 이름을 바꾸려면 여기만 고치면 됩니다.

export type FieldType = "text" | "textarea" | "longtext" | "number" | "date" | "select" | "relation" | "bool" | "image" | "images" | "youtube" | "readonly";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  hint?: string;
  options?: string[];
  relation?: { table: string; label: string; order?: string };
  default?: string | number | boolean;
};

export type Resource = {
  key: string;
  table: string;
  label: string;        // 메뉴 이름
  item: string;         // 한 건을 부르는 말
  group: string;
  fixed?: Record<string, string>;   // 이 화면에서 항상 정해지는 값 (예: 게시판 종류)
  order: { column: string; ascending: boolean }[];
  list: { name: string; label: string; type?: "date" | "datetime" | "bool" | "relation" | "price" }[];
  fields: Field[];
  canCreate?: boolean;
  searchable?: string[];
  filter?: { name: string; label: string; relation: { table: string; label: string; order?: string } };
  help?: string;
};

const statusSession = ["모집 중", "모집 예정", "진행 중", "마감", "종료"];

export const resources: Resource[] = [
  {
    key: "enrollments", table: "enrollments", label: "수강 신청", item: "신청", group: "신청과 예약", canCreate: false,
    order: [{ column: "created_at", ascending: false }],
    list: [{ name: "created_at", label: "받은 날", type: "datetime" }, { name: "name", label: "이름" }, { name: "phone", label: "전화" }, { name: "session_label", label: "수업" }, { name: "status", label: "상태" }],
    searchable: ["name", "phone"],
    fields: [
      { name: "status", label: "처리 상태", type: "select", options: ["새 신청", "연락 완료", "등록 확정", "취소"] },
      { name: "session_label", label: "신청한 수업", type: "readonly" },
      { name: "name", label: "이름", type: "readonly" },
      { name: "phone", label: "전화번호", type: "readonly" },
      { name: "email", label: "이메일", type: "readonly" },
      { name: "church", label: "교회 또는 소개한 분", type: "readonly" },
      { name: "message", label: "남긴 말씀", type: "readonly" },
      { name: "created_at", label: "받은 시각", type: "readonly" },
    ],
  },
  {
    key: "consultations", table: "consultations", label: "상담 예약", item: "예약", group: "신청과 예약", canCreate: false,
    order: [{ column: "created_at", ascending: false }],
    list: [{ name: "created_at", label: "받은 날", type: "datetime" }, { name: "name", label: "이름" }, { name: "phone", label: "전화" }, { name: "preferred_date", label: "희망 날짜", type: "date" }, { name: "status", label: "상태" }],
    searchable: ["name", "phone"],
    fields: [
      { name: "status", label: "처리 상태", type: "select", options: ["새 예약", "연락 완료", "상담 확정", "상담 완료", "취소"] },
      { name: "topic", label: "상담 내용", type: "readonly" },
      { name: "preferred_date", label: "희망 날짜", type: "readonly" },
      { name: "preferred_time", label: "희망 시간", type: "readonly" },
      { name: "name", label: "이름", type: "readonly" },
      { name: "phone", label: "전화번호", type: "readonly" },
      { name: "email", label: "이메일", type: "readonly" },
      { name: "message", label: "남긴 말씀", type: "readonly" },
      { name: "created_at", label: "받은 시각", type: "readonly" },
    ],
  },
  {
    key: "sessions", table: "class_sessions", label: "수업 일정표", item: "수업", group: "수업",
    order: [{ column: "start_date", ascending: false }],
    list: [{ name: "title", label: "수업" }, { name: "status", label: "상태" }, { name: "start_date", label: "시작일", type: "date" }, { name: "is_published", label: "공개", type: "bool" }],
    help: "여기서 만든 수업이 홈 화면과 수업 안내, 수강 신청 화면에 자동으로 나옵니다. 상태가 '모집 중'이나 '모집 예정'인 수업만 신청을 받습니다.",
    fields: [
      { name: "title", label: "수업 이름", type: "text", required: true, hint: "예: 초급반 5기, 통합고급반 2기" },
      { name: "course_id", label: "교육과정", type: "relation", relation: { table: "courses", label: "name", order: "sort" } },
      { name: "status", label: "상태", type: "select", options: statusSession, default: "모집 중" },
      { name: "start_date", label: "시작일", type: "date" },
      { name: "end_date", label: "끝나는 날", type: "date" },
      { name: "schedule", label: "일정 설명", type: "text", hint: "예: 매주 수요일 (12/2, 12/9, 12/16, 12/23)" },
      { name: "time_text", label: "시간", type: "text", hint: "예: 오전 9:30 ~ 오후 1:30" },
      { name: "location", label: "장소", type: "text" },
      { name: "capacity", label: "정원 (명)", type: "number" },
      { name: "fee", label: "수강료", type: "text", hint: "예: $300 (간단한 김밥 식사 제공)" },
      { name: "notes", label: "참고 사항", type: "textarea" },
      { name: "is_published", label: "사이트에 공개", type: "bool", default: true },
    ],
  },
  {
    key: "courses", table: "courses", label: "교육과정", item: "과정", group: "수업",
    order: [{ column: "sort", ascending: true }],
    list: [{ name: "name", label: "과정" }, { name: "hours", label: "시간" }, { name: "fee", label: "수강료" }, { name: "is_active", label: "공개", type: "bool" }],
    fields: [
      { name: "name", label: "과정 이름", type: "text", required: true },
      { name: "summary", label: "한 줄 소개", type: "text" },
      { name: "audience", label: "대상", type: "text" },
      { name: "hours", label: "시간", type: "text", hint: "예: 4주 집중실습, 총 16시간" },
      { name: "fee", label: "수강료", type: "text" },
      { name: "description", label: "자세한 설명", type: "longtext" },
      { name: "sort", label: "순서 (작을수록 앞)", type: "number", default: 0 },
      { name: "is_active", label: "사이트에 공개", type: "bool", default: true },
    ],
  },
  {
    key: "notices", table: "posts", label: "공지사항", item: "공지", group: "게시판", fixed: { board: "notice" },
    order: [{ column: "is_pinned", ascending: false }, { column: "created_at", ascending: false }],
    list: [{ name: "title", label: "제목" }, { name: "created_at", label: "올린 날", type: "date" }, { name: "is_pinned", label: "중요", type: "bool" }, { name: "is_hidden", label: "숨김", type: "bool" }],
    fields: [
      { name: "title", label: "제목", type: "text", required: true },
      { name: "body", label: "내용", type: "longtext" },
      { name: "image_url", label: "사진 또는 포스터", type: "image" },
      { name: "youtube_url", label: "유튜브 영상 주소", type: "youtube" },
      { name: "author_name", label: "작성자", type: "text", default: "뉴욕스본스도연구원" },
      { name: "is_pinned", label: "중요 공지 (맨 위에 고정)", type: "bool" },
      { name: "is_hidden", label: "숨기기", type: "bool" },
    ],
  },
  {
    key: "free", table: "posts", label: "자유게시판", item: "글", group: "게시판", fixed: { board: "free" },
    order: [{ column: "created_at", ascending: false }],
    list: [{ name: "title", label: "제목" }, { name: "author_name", label: "작성자" }, { name: "created_at", label: "올린 날", type: "date" }, { name: "is_hidden", label: "숨김", type: "bool" }],
    searchable: ["title", "author_name"],
    help: "방문자가 쓴 글이 바로 올라옵니다. 부적절한 글은 '숨기기'를 켜거나 삭제하세요.",
    fields: [
      { name: "title", label: "제목", type: "text", required: true },
      { name: "author_name", label: "작성자", type: "text" },
      { name: "body", label: "내용", type: "longtext" },
      { name: "youtube_url", label: "유튜브 영상 주소", type: "youtube" },
      { name: "is_pinned", label: "맨 위에 고정", type: "bool" },
      { name: "is_hidden", label: "숨기기", type: "bool" },
    ],
  },
  {
    key: "reviews", table: "posts", label: "체험 후기", item: "후기", group: "자료실", fixed: { board: "review" },
    order: [{ column: "is_hidden", ascending: false }, { column: "created_at", ascending: false }],
    list: [{ name: "title", label: "제목" }, { name: "author_name", label: "작성자" }, { name: "created_at", label: "올린 날", type: "date" }, { name: "is_hidden", label: "승인 대기", type: "bool" }],
    help: "방문자가 보낸 후기는 '승인 대기'로 들어옵니다. 내용을 확인하고 '숨기기'를 끄면 사이트에 올라갑니다. 후기 영상은 유튜브 주소만 붙여 넣으면 됩니다.",
    fields: [
      { name: "title", label: "제목", type: "text", required: true },
      { name: "author_name", label: "작성자", type: "text" },
      { name: "body", label: "내용", type: "longtext" },
      { name: "youtube_url", label: "후기 영상 (유튜브 주소)", type: "youtube" },
      { name: "image_url", label: "사진", type: "image" },
      { name: "is_pinned", label: "맨 위에 고정", type: "bool" },
      { name: "is_hidden", label: "숨기기 (켜져 있으면 사이트에 안 보임)", type: "bool" },
    ],
  },
  {
    key: "videos", table: "videos", label: "스본스도 영상", item: "영상", group: "자료실",
    order: [{ column: "category_id", ascending: true }, { column: "sort", ascending: true }],
    list: [{ name: "title", label: "제목" }, { name: "category_id", label: "분류", type: "relation" }, { name: "is_featured", label: "추천", type: "bool" }],
    searchable: ["title"],
    filter: { name: "category_id", label: "분류", relation: { table: "video_categories", label: "name", order: "sort" } },
    help: "유튜브에 영상을 올린 뒤 그 주소를 붙여 넣으면 사이트에 바로 나옵니다. '추천'을 켜면 홈 화면과 영상 첫 화면에 보입니다.",
    fields: [
      { name: "youtube_url", label: "유튜브 주소", type: "youtube", required: true, hint: "예: https://www.youtube.com/watch?v=... 또는 https://youtu.be/..." },
      { name: "title", label: "제목", type: "text", required: true },
      { name: "category_id", label: "분류 (아픈 부위)", type: "relation", relation: { table: "video_categories", label: "name", order: "sort" }, required: true },
      { name: "sort", label: "순서 (작을수록 앞)", type: "number", default: 0 },
      { name: "is_featured", label: "추천 영상", type: "bool" },
    ],
  },
  {
    key: "video_categories", table: "video_categories", label: "영상 분류", item: "분류", group: "자료실",
    order: [{ column: "sort", ascending: true }],
    list: [{ name: "name", label: "이름" }, { name: "slug", label: "주소 이름" }, { name: "sort", label: "순서" }],
    fields: [
      { name: "name", label: "분류 이름", type: "text", required: true, hint: "예: 무릎" },
      { name: "slug", label: "주소에 쓰일 영어 이름", type: "text", required: true, hint: "영어 소문자와 - 만 써 주세요. 예: knee" },
      { name: "description", label: "설명", type: "text" },
      { name: "sort", label: "순서 (작을수록 앞)", type: "number", default: 0 },
    ],
  },
  {
    key: "columns", table: "columns", label: "스본스도 칼럼", item: "칼럼", group: "자료실",
    order: [{ column: "published_at", ascending: false }],
    list: [{ name: "title", label: "제목" }, { name: "published_at", label: "날짜", type: "date" }, { name: "is_published", label: "공개", type: "bool" }],
    help: "본문 사이에 사진을 넣으려면 '본문에 넣을 사진'으로 사진을 올리고, 본문에서 그 자리에 [사진1], [사진2]처럼 한 줄로 적으세요. 적지 않은 사진은 글 끝에 나옵니다. 소제목은 줄 앞에 ## 를 붙이세요.",
    fields: [
      { name: "title", label: "제목", type: "text", required: true },
      { name: "summary", label: "요약 (목록에 보이는 한두 줄)", type: "textarea" },
      { name: "cover_url", label: "대표 사진", type: "image" },
      { name: "body", label: "본문", type: "longtext" },
      { name: "images", label: "본문에 넣을 사진", type: "images" },
      { name: "author", label: "글쓴이", type: "text", default: "KSS 뉴욕스본스도연구원장 문필" },
      { name: "published_at", label: "날짜", type: "date" },
      { name: "is_published", label: "사이트에 공개", type: "bool", default: true },
    ],
  },
  {
    key: "products", table: "products", label: "스본스도 용품", item: "용품", group: "자료실",
    order: [{ column: "sort", ascending: true }],
    list: [{ name: "name", label: "이름" }, { name: "price", label: "가격", type: "price" }, { name: "is_active", label: "공개", type: "bool" }],
    fields: [
      { name: "name", label: "용품 이름", type: "text", required: true },
      { name: "price", label: "가격 ($)", type: "number", hint: "숫자만 적어 주세요. 예: 25" },
      { name: "price_note", label: "가격 옆 설명", type: "text", hint: "예: 세금 포함, 2개 세트" },
      { name: "image_url", label: "사진", type: "image" },
      { name: "description", label: "설명", type: "textarea" },
      { name: "sort", label: "순서 (작을수록 앞)", type: "number", default: 0 },
      { name: "is_active", label: "사이트에 공개", type: "bool", default: true },
    ],
  },
  {
    key: "albums", table: "albums", label: "사진과 영상", item: "앨범", group: "게시판",
    order: [{ column: "event_date", ascending: false }],
    list: [{ name: "title", label: "앨범" }, { name: "event_date", label: "날짜", type: "date" }, { name: "is_published", label: "공개", type: "bool" }],
    help: "앨범을 먼저 저장한 뒤, 같은 화면 아래에서 사진 여러 장을 한 번에 올리거나 유튜브 영상을 더할 수 있습니다.",
    fields: [
      { name: "title", label: "앨범 이름", type: "text", required: true, hint: "예: 초급반 4기 수료식" },
      { name: "event_date", label: "날짜", type: "date" },
      { name: "description", label: "설명", type: "textarea" },
      { name: "cover_url", label: "대표 사진", type: "image", hint: "비워 두면 첫 번째 사진이 대표 사진이 됩니다." },
      { name: "sort", label: "순서", type: "number", default: 0 },
      { name: "is_published", label: "사이트에 공개", type: "bool", default: true },
    ],
  },
];

export const getResource = (key: string) => resources.find((r) => r.key === key);
export const groups = Array.from(new Set(resources.map((r) => r.group)));
