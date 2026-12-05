// 기존 nykss.com 과 2026년 통합고급반 포스터에서 옮겨 온 처음 내용입니다.
// Supabase 를 연결하면 `npm run seed` 로 이 내용이 DB 에 들어가고, 이후에는 관리자 화면에서 고칩니다.
// Supabase 를 연결하기 전(미리보기 모드)에는 사이트가 이 파일을 그대로 보여 줍니다.

import videosRaw from "./seed-videos.json";
import type { Album, AlbumItem, ClassSession, Column, Course, Post, Product, Video, VideoCategory } from "@/lib/types";

export const seedCourses: Course[] = [
  {
    id: "course-basic",
    name: "초급반 과정",
    summary: "스본스도의 기본 원리와 통증 완화 체험으로 자가치유의 기초를 다집니다.",
    description:
      "10주 과정(스도 체험 2회 포함)으로 스본스도의 기본 원리와 실제 통증 완화 체험을 통해 자가치유력의 기초를 다집니다. 매주 뉴욕나눔터(플러싱)에서 진행합니다. 등록하시는 모든 분께 KSS 동영상 320편과 해부학 영상(USB 128GB)을 드리며, 수료 후에는 연구원 평생회원 자격이 주어집니다.",
    hours: "총 12시간",
    audience: "자가치유에 관심 있는 누구나",
    fee: "",
    sort: 1,
    is_active: true,
  },
  {
    id: "course-advanced",
    name: "통합고급반 과정",
    summary: "배운 원리를 2인 1조 반복 실습으로 내 손의 기술로 완성하는 정규과정의 마지막 단계입니다.",
    description:
      "초급반에서 배운 원리를 실제 손끝의 기술로 완성하는 과정입니다. 자극 각도와 힘줄 포인트를 정확히 익히는 2인 1조 반복 집중실습으로 4주 동안 실력을 높이고, 수료 후에는 월례회에서 계속 함께 연습합니다.\n\n주요 실습 내용\n1. 스도 각도와 자극 깊이 정밀 교정\n2. 2인 1조 상호실습과 반복 훈련\n3. 자극 각도와 힘줄 포인트 정확히 익히기\n4. 발과 발목에서 무릎, 고관절, 허리까지 전신 연결 실습\n\n수강생 전원 특전: 원장 직접 1:1 스도 체험 2회\n초급(12시간) + 통합고급(16시간) = 총 28시간 정규과정 수료와 수료증 수여",
    hours: "4주 집중실습, 총 16시간",
    audience: "NYKSS 초급반 수료자",
    fee: "$300 (간단한 김밥 식사 제공)",
    sort: 2,
    is_active: true,
  },
  {
    id: "course-pro",
    name: "전문인 집중 과정",
    summary: "정규과정을 마친 분들을 위한 전문인 과정입니다.",
    description: "자세한 내용은 전화로 문의해 주세요.",
    hours: "",
    audience: "정규과정 수료자",
    fee: "",
    sort: 3,
    is_active: true,
  },
];

export const seedSessions: ClassSession[] = [
  {
    id: "session-adv-1",
    course_id: "course-advanced",
    title: "통합고급반 1기",
    start_date: "2026-12-02",
    end_date: "2026-12-23",
    schedule: "매주 수요일 (12/2, 12/9, 12/16, 12/23)",
    time_text: "오전 9:30 ~ 오후 1:30",
    location: "뉴욕스본스도연구원, 170-04 Northern Blvd, Flushing, NY",
    capacity: null,
    fee: "$300 (간단한 김밥 식사 제공)",
    status: "진행 중",
    notes: "원장 직접 지도, 2인 1조 집중실습",
    is_published: true,
  },
  {
    id: "session-basic-next",
    course_id: "course-basic",
    title: "초급반 다음 기수",
    start_date: null,
    end_date: null,
    schedule: "일정이 정해지면 알려 드립니다",
    time_text: "",
    location: "뉴욕나눔터 (플러싱)",
    capacity: null,
    fee: "",
    status: "모집 예정",
    notes: "미리 신청하시면 일정이 정해질 때 연락드립니다.",
    is_published: true,
  },
];

const notice1Body = `KSS 스본스도 기본 이론과 몸의 균형, 통증의 관계, 근육과 관절의 연결 원리를 소개합니다. 현장 시연과 직접 체험도 함께 진행됩니다.

일시: 2026년 9월 30일(수) 오전 9:30 ~ 오후 12:30
장소: 기독뉴스 아카데미, 170-04 Northern Blvd, 2F
참가비: 무료 (사전 예약 필수)
문의와 예약: 718-414-4848 / 718-353-2537`;

export const seedPosts: Post[] = [
  {
    id: "notice-advanced-1",
    board: "notice",
    title: "통합고급반 1기 모집 (12월 2일 ~ 23일, 매주 수요일)",
    body: `NYKSS 정규과정의 마지막 단계, 통합고급반 1기를 모집합니다.

대상: NYKSS 초급반 수료자
일정: 12/2, 12/9, 12/16, 12/23 (수)
시간: 오전 9:30 ~ 오후 1:30 (4주 집중실습, 총 16시간)
장소: 뉴욕스본스도연구원, 170-04 Northern Blvd, Flushing, NY
수강료: $300 (간단한 김밥 식사 제공)
지도: 문필 원장

수강생 전원에게 원장 직접 1:1 스도 체험 2회를 드리며, 초급(12시간)과 통합고급(16시간)을 마치면 총 28시간 정규과정 수료증을 드립니다. 수료 후에도 월례회에서 계속 연습합니다.

문의와 등록: 718-414-4848 / 718-353-2537`,
    author_name: "뉴욕스본스도연구원",
    image_url: "/images/site/practice-sdo.jpg",
    youtube_url: null,
    is_pinned: true,
    is_hidden: false,
    created_at: "2026-11-20T09:00:00-05:00",
  },
  {
    id: "notice-lecture-0930",
    board: "notice",
    title: "9월 30일 무료 공개강의 개최",
    body: notice1Body,
    author_name: "뉴욕스본스도연구원",
    image_url: "/images/notices/free-lecture-0930.jpg",
    youtube_url: null,
    is_pinned: false,
    is_hidden: false,
    created_at: "2026-09-15T09:00:00-04:00",
  },
  {
    id: "notice-free-experience",
    board: "notice",
    title: "스본스도 무료 체험 안내",
    body: "스본스도를 직접 체험해 보실 수 있는 무료 체험을 진행합니다. 자세한 일정은 전화로 문의해 주세요.\n\n문의: 718-353-2537",
    author_name: "뉴욕스본스도연구원",
    image_url: "/images/notices/free-experience.jpg",
    youtube_url: null,
    is_pinned: false,
    is_hidden: false,
    created_at: "2026-08-20T09:00:00-04:00",
  },
  {
    id: "review-video-1",
    board: "review",
    title: "스본스도 체험 후기 영상",
    body: "",
    author_name: "뉴욕스본스도연구원",
    image_url: null,
    youtube_url: "https://www.youtube.com/watch?v=5-y9fjSiAE4",
    is_pinned: true,
    is_hidden: false,
    created_at: "2025-10-01T09:00:00-04:00",
  },
  {
    id: "review-video-2",
    board: "review",
    title: "스본스도 체험 후기 영상 2",
    body: "",
    author_name: "뉴욕스본스도연구원",
    image_url: null,
    youtube_url: "https://www.youtube.com/watch?v=rIHPZshAnXk",
    is_pinned: true,
    is_hidden: false,
    created_at: "2025-10-01T09:00:00-04:00",
  },
  {
    id: "review-goan",
    board: "review",
    title: "무릎이 완전히 나아 계단도 잘 오르내립니다",
    body: "오랜만에 문안드립니다. 지긋지긋한 여름도 지나가고 선선한 날씨에 마음이 좀 누그러져 한가로움을 만끽해 봅니다.\n\n저는 우연찮게 다른 교회의 모임에 참석하였다가 그곳에서 기독뉴스를 접하고 집에 가져와 '발끝 오무리기' 기사를 읽고 자기 전 몇 번 하였는데, 신기하게도 오른쪽 무릎 바깥쪽이 편해지는 것을 느껴 곧바로 KSS 스본스도 1기생으로 등록하였습니다. 무릎이 부어서 아프고 열도 있어서 걷기에 불편했는데, 지금은 완전히 나아서 정상적으로 걸을 수 있고 계단도 잘 오르내리고 있어요.\n\n모든 것이 하나님의 은혜요 감사하며, 또한 문 목사님의 수고에 감사드립니다.",
    author_name: "스본스도 뉴욕 1기생 고앤",
    image_url: null,
    youtube_url: null,
    is_pinned: false,
    is_hidden: false,
    created_at: "2025-08-26T09:00:00-04:00",
  },
  {
    id: "review-shoes",
    board: "review",
    title: "신발 가게에서 스본!",
    body: "엊그제는 신발 가게에 갑자기 가게 되었다. 그 자리에서 새 신을 신은 선생님이 아래로 누르기 스본을 하라고 하셨다. 이런 곳에서도 스본이 가능한가? 잠시 머뭇거렸지만 순종했다.\n\n결과는 놀라웠다. 여러 신발 중에 스본에 합격한 신발을 하나 선택했다.\n\n나는 깨달았다. 스본스도가 강의실 전용이 아닌, 우리들의 실생활에 바로 적용할 수 있다는 것을!",
    author_name: "이추실 목사",
    image_url: null,
    youtube_url: null,
    is_pinned: false,
    is_hidden: false,
    created_at: "2025-08-26T10:00:00-04:00",
  },
  {
    id: "review-park",
    board: "review",
    title: "맞는 신발, 생체리듬의 변화",
    body: "앗! 신발. 맞는 신발... 생체리듬의 현저한 변화가 왔어요. 화이팅!",
    author_name: "박수자 목사",
    image_url: null,
    youtube_url: null,
    is_pinned: false,
    is_hidden: false,
    created_at: "2025-08-27T09:00:00-04:00",
  },
  {
    id: "review-eyes",
    board: "review",
    title: "맨눈으로 작은 그림이 보였습니다",
    body: "저는 녹내장과 황반변성으로 차츰 실명되는 위기의 환자입니다. 그래서 안경을 끼어야만 보이는 그림 속의 작은 얼굴의 눈이 오늘 아침엔 맨눈으로도 보이지 않겠어요! 와우!\n\n문필 선생님의 스본스도 덕분입니다. 감사합니다.",
    author_name: "이추실 목사",
    image_url: null,
    youtube_url: null,
    is_pinned: false,
    is_hidden: false,
    created_at: "2025-09-10T09:00:00-04:00",
  },
  {
    id: "review-moon-0926",
    board: "review",
    title: "쇠붙이가 근육을 느리게 한다는 것을 스본으로 확인",
    body: "어제 65세 여성이 회원 가입하고 스본스도를 받았습니다. 미용실을 경영하고 계시는 분인데 왼쪽 무릎 통증이 있어서 소개받고 오셨습니다. 8년 전 왼쪽 팔 수술을 해서 두 곳에 수술 자국이 길게 있었습니다.\n\n발 스본을 해 보니 오른쪽과 왼쪽 모두 근육이 느린 것을 알게 되었습니다. 그래서 쓰고 있던 안경에 절연테이프를 붙이고 다시 스본을 하니 무릎 구부리기 같은 동작에서 근육의 힘이 강해졌습니다. 인체에는 생체전류가 흐르고, 쇠붙이가 근육의 힘과 속도를 느리게 한다는 것을 설명해 드렸습니다.",
    author_name: "문필",
    image_url: null,
    youtube_url: null,
    is_pinned: false,
    is_hidden: false,
    created_at: "2025-09-26T09:00:00-04:00",
  },
];

const col1 = `어느 날 목공 작업을 하고 있던 지인이 갑자기 외마디 소리와 함께 손을 힘차게 뿌리치는 동작과 동시에 손등에 통증을 느꼈습니다. 왼손에 끼고 있던 장갑이 목공 장비의 날카로운 톱날에 낚아채여 빨려 들어가는 찰나, 자기도 모르게 왼손을 힘차게 뿌리치며 톱날에서 벗어났습니다.

사고는 순식간에 일어났고, 손등의 뼈가 크게 다칠 수 있는 상황에서 벗어난 것을 확인하자 안도감이 들었습니다. 무의식 신경이 살아나면 근육의 속도가 빨라지고 힘이 강해진다는 진실을 다시 체험한 일이었습니다.

[사진1]

## 0.3초의 비밀, 우리 몸의 무의식 KSNS를 깨우다

우리는 걸을 때 넘어지는 찰나 자신도 모르게 팔을 뻗어 몸을 보호합니다. 뜨거운 냄비에 손이 닿았을 때 "앗 뜨거워"라고 생각하기도 전에 이미 손을 떼고 있습니다. 이러한 반응 속도의 비밀은 우리의 의식적인 뇌가 명령을 내리는 것이 아니라, 우리 몸의 숨겨진 보호신경인 KSNS(안전보호신경계)가 작동하기 때문입니다.

## KSNS의 절대 법칙 0.3초, 의식과 무의식의 경계

김세연 교수가 발견한 KSNS는 우리 몸을 24시간 내내 보호하는 무의식 신경 시스템입니다. 우리 몸의 무게 중심 높이인 약 1미터에서 사람이 넘어질 때 땅에 닿기까지 걸리는 시간은 약 0.5초입니다. 여기서 0.3초는 매우 중요한 경계선이 됩니다.

위험을 감지하고 뇌로 정보를 보내고 뇌의 명령을 받아 반응하는 의식 신경은 반응 속도가 대체로 0.5초 정도입니다. 그러나 KSNS의 무의식 반사는 0.3초 이내에 뇌를 거치지 않고 척수에서 바로 반응이 일어나기 때문에 생각보다 몸이 먼저 움직여 몸을 보호할 수 있습니다. 물론 무의식 신경에 장애가 있거나 나이가 들어가면서 반사작용의 속도는 점점 늦어지게 됩니다.

문제는 현대인의 잘못된 생활 습관, 특히 발을 압박하는 신발 생활로 인해 이 0.3초의 반사 신경이 점차 무뎌지고 고장 난다는 점입니다. KSNS의 반사 속도가 느려지면 위험 상황에서 우리 몸은 충격을 그대로 받게 됩니다. 발목을 삐끗하고 무릎 연골이 닳고 허리를 다치는 과정의 이면에는 이처럼 느려진 보호 시스템이 있습니다.

## 0.3초의 반사를 이용한 진단, 스본

스본은 단순히 눈으로 보고 만져 보는 것을 넘어 KSNS의 0.3초 반사 능력을 직접 시험하는 과정입니다. 관리자는 환자와 서로 힘의 균형을 맞춘 상태를 유지하다가 예고 없이 0.3초의 매우 빠른 속도로 순간적인 힘을 가합니다. 건강한 신경은 즉각 반응하여 힘을 유지하지만 고장 난 신경은 버티지 못하고 힘이 빠지게 됩니다.

스본의 가장 큰 의의는 통증이나 불편함을 느끼지 못하는 잠복기에서부터 문제의 근본 원인을 발견할 수 있다는 점입니다. 병이 깊어지기 전에 선제적으로 대응하는 예방적 스도가 가능해집니다.

## 경이로운 치유, 스도

스본을 통해 고장 난 신경 포인트를 찾아낸 뒤에는 스도를 통해 시스템을 리셋합니다. 스도는 단순한 마사지나 지압이 아닙니다. 고장 난 신경 포인트에 0.3초에서 0.5초 이내의 정교하게 제어된 자극을 주는 것으로, 작동을 멈춘 기계의 리셋 버튼을 누르는 것과 같습니다.

잠자던 신경이 깨어나면 그 신경의 통제를 받던 근육은 본래의 힘과 속도를 되찾습니다. 이것은 기적이나 신비가 아니라 우리 몸의 무의식 신경 시스템의 작동 원리를 이해하고 적용한 결과입니다.

## 진정한 예방의 시작

우리 몸 안에는 외부 위험으로부터 우리를 보호하는 빠른 수호신경계 KSNS가 있지만, 현대 문명은 이 소중한 시스템을 잠들게 하고 있습니다. 증상이 나타나기 전 0.3초의 반사를 스본하여 문제의 싹을 미리 발견하고 스도함으로써 자신과 가족의 건강을 미리 지켜 나가시길 바랍니다.`;

const col2 = `## 걷기의 놀라운 효과

걷기가 건강에 좋다는 것은 누구나 아는 사실입니다. 걷기는 600개 이상의 근육과 200여 개의 뼈를 동시에 움직여 뼈마디 기능을 향상시키고 혈압을 낮추는 데 도움을 줍니다. 또한 뇌 노화를 막고 혈당과 중성지방 수치를 낮춰 주며, 체중 감량과 우울증 예방에도 효과적입니다.

[사진1]

## 새로운 대안, 스본스도(KSNS)

서울 출생의 독일 거주 김세연 교수가 발견한 스본스도는 몸의 전체적인 균형과 무의식 신경의 활성화를 중요시합니다. 지압이나 간단한 도구를 사용하여 몸의 무너진 균형을 바로잡아 스스로 치유하도록 돕는 방법으로, 특히 발바닥, 그중에서도 발가락에 퍼져 있는 신경의 활성화를 강조합니다.

공학을 전공한 김세연 교수는 인체를 공학적 기계 구조와 신경망의 네트워크로 보고, 뼈와 관절의 수평과 수직을 유지하면서 몸의 무게 중심이 늘 몸 안에 있어야 한다고 설명합니다. 스본스도는 몸의 기초를 발, 그중에서도 엄지발가락으로 보고, 양쪽 발바닥과 발가락이 좌우 균형과 앞뒤 수직을 이루게 하면서 뼈와 근육을 조절하는 무의식 신경점을 눌러 관리합니다.

스본스도의 큰 장점은 손과 눈의 감각으로 불균형점을 찾아내기 때문에 고가의 장비와 검사가 필요하지 않다는 점입니다.

## 경험자들의 후기

60대 김인X 님은 "스본스도를 받을 때엔 아픈 통증과 시원함이 교차되면서 붓기도 빠지고 혈관이 뚫리는 듯한 느낌이었다"고 말했습니다. 84세의 조문X 님은 "5번 치료 후부터 지팡이를 던졌고, 한 달 이상 진통제를 복용하지 않고 지내고 있다"고 밝혔습니다.

## 맺으며

걷기는 누구나 쉽게 시작할 수 있는 건강 관리 방법이며, 스본스도는 몸의 균형을 바로잡아 스스로 치유하도록 돕는 새로운 대안입니다. 걷기와 스본스도를 함께한다면 더욱 건강하고 활기찬 삶을 누릴 수 있을 것입니다.`;

const col3 = `최근 중국 베이징에서 열린 하프 마라톤 대회에는 1만5천 명의 사람과 함께 21대의 휴머노이드 로봇이 출전했습니다. 로봇 기술은 스포츠와 일상을 넘나들며 빠르게 발전하고 있습니다.

그러나 아무리 첨단 기술이 발달하더라도 로봇이 아직 넘지 못한 본질적 한계가 있습니다. 바로 섬세한 감각과 신경 조절 능력입니다. 인간처럼 유리창을 닦을 수 있는 섬세한 조절력은 아직 구현되지 못했습니다.

## 인간 신체의 정교함

인간의 발바닥에는 약 20만 개에 달하는 신경 말단이 분포되어 있습니다. 이처럼 밀집된 감각 센서는 우리 몸 전체의 균형과 반응 속도를 조절하며, 실시간으로 뇌와 연결되어 움직임을 조율합니다.

김세연 교수의 자연의학 이론 'KSNS 12법칙' 중 제4법칙에 따르면, 손가락과 발가락의 신경세포는 근육의 힘과 속도를 결정짓는 열쇠입니다. 우리가 얼음 위를 걸을 때 발가락은 감지된 위험 신호에 따라 즉시 반응을 조정해 속도를 늦추고, 근육의 긴장을 풀어 넘어짐을 막습니다.

## 왜 지금 발의 건강이 중요한가

발은 단순한 이동 수단이 아닙니다. 발가락은 몸 전체의 균형 감각, 근육 조절, 신경 전달의 핵심 시작점입니다. 건강한 발은 무릎, 허리, 어깨, 목까지 영향을 줍니다. 반대로 발의 균형이 무너지면 근골격계의 연쇄적인 붕괴가 시작됩니다.

KSS 스본스도는 발가락과 하체의 감각 신경을 자극하고 근육을 다시 훈련시켜 전신 건강을 회복하도록 설계된 자연의학 기반 프로그램입니다. 약도, 주사도 필요 없습니다. 창조주께서 주신 자가치유 능력을 다시 깨워 주는 것이 핵심입니다.

## 건강한 발, 회복의 출발점

로봇이 아무리 진화해도 발가락 하나의 섬세한 감각을 완전히 구현하지 못합니다. 지금, 발가락 하나에서 시작되는 회복을 경험해 보십시오.`;

const author = "KSS 뉴욕스본스도연구원장 문필 (건강관리사, 바른체형건강지도사, 노후생활전문가)";

export const seedColumns: Column[] = [
  {
    id: "column-feet",
    title: "발과 발가락의 중요성, 인간 회복의 시작점",
    summary: "로봇이 아직 따라오지 못하는 인간 발가락의 섬세한 감각과 신경 조절, 그리고 발 건강이 중요한 이유.",
    body: col3,
    cover_url: "/images/site/practice-feet.jpg",
    images: [],
    author,
    published_at: "2025-11-01",
    is_published: true,
  },
  {
    id: "column-walking",
    title: "걷기와 스본스도(KSNS): 건강한 삶을 위한 새로운 접근",
    summary: "누구나 아는 걷기의 효과와, 몸의 균형을 바로잡아 스스로 치유하도록 돕는 스본스도를 함께 소개합니다.",
    body: col2,
    cover_url: "/images/columns/column-walking.jpg",
    images: ["/images/site/practice-class.jpg"],
    author,
    published_at: "2025-10-01",
    is_published: true,
  },
  {
    id: "column-03s",
    title: "0.3초의 반사를 이용한 진단과 치유 '스본스도'",
    summary: "생각보다 몸이 먼저 움직이는 0.3초의 무의식 반사, 그리고 그것을 시험하는 스본과 되살리는 스도.",
    body: col1,
    cover_url: "/images/columns/column-03s.jpg",
    images: ["/images/site/practice-sdo.jpg"],
    author,
    published_at: "2025-09-01",
    is_published: true,
  },
];

const categoryDefs: [string, string, string][] = [
  ["ksns-theory", "KSNS 이론", "김세연 교수의 KSNS 이론 강의"],
  ["foot-ankle", "발과 발목", "족저근막염, 무지외반증, 아킬레스 통증"],
  ["knee", "무릎", "관절염, 연골 파열, 무릎 통증"],
  ["hip-pelvis", "고관절과 골반", "고관절, 천장관절, 치골 통증"],
  ["back-disc", "허리 디스크", "허리 통증, 디스크, 척추 협착증"],
  ["neck-head", "목, 경추, 두통", "목 디스크, 두통, 어지럼증"],
  ["hand-arm", "손, 손목, 팔", "어깨, 오십견, 엘보, 손목"],
  ["internal", "내장기관과 호흡기", "천식, 심장, 소화기, 당뇨, 감기"],
  ["whole-body", "전신 통증", "다발성경화증, 섬유근육통, 대상포진"],
  ["sbon-method", "스본 방법", "스본으로 원인을 찾는 방법"],
  ["exercise", "스본스도 후 운동", "집에서 하는 운동 방법"],
];

export const seedVideoCategories: VideoCategory[] = categoryDefs.map(([slug, name, description], i) => ({
  id: "cat-" + slug,
  slug,
  name,
  description,
  sort: i + 1,
}));

const featured = new Set(["ct2YqyQSzCo", "G7gtkWxHM1I", "tBl6YAIiEDw", "Piu_Go_xVTI"]);

export const seedVideos: Video[] = Object.entries(videosRaw as Record<string, string[]>).flatMap(([slug, list]) =>
  list.map((line, i) => {
    const [yid, title] = line.split("|");
    return {
      id: `v-${slug}-${i}`,
      category_id: "cat-" + slug,
      title,
      youtube_url: `https://www.youtube.com/watch?v=${yid}`,
      sort: i + 1,
      is_featured: featured.has(yid),
      created_at: "2025-01-01T00:00:00Z",
    };
  }),
);

export const seedProducts: Product[] = [];

export const seedAlbums: Album[] = [
  {
    id: "album-graduation-3",
    title: "KSS 뉴욕스본스도 중급반 1기와 초급반 3기 수료식",
    description: "",
    event_date: "2025-09-01",
    cover_url: "/images/gallery/album2-07.jpg",
    sort: 1,
    is_published: true,
  },
  {
    id: "album-basic-1",
    title: "KSS 뉴욕 초급반 1기",
    description: "",
    event_date: "2025-06-01",
    cover_url: "/images/gallery/album1-07.jpg",
    sort: 2,
    is_published: true,
  },
];

export const seedAlbumItems: AlbumItem[] = [
  ...Array.from({ length: 11 }, (_, i) => ({
    id: `ai-2-${i + 1}`,
    album_id: "album-graduation-3",
    image_url: `/images/gallery/album2-${String(i + 1).padStart(2, "0")}.jpg`,
    youtube_url: null,
    caption: "",
    sort: i + 1,
  })),
  ...Array.from({ length: 11 }, (_, i) => ({
    id: `ai-1-${i + 1}`,
    album_id: "album-basic-1",
    image_url: `/images/gallery/album1-${String(i + 1).padStart(2, "0")}.jpg`,
    youtube_url: null,
    caption: "",
    sort: i + 1,
  })),
];
