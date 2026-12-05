# 뉴욕스본스도연구원 새 홈페이지

휴대폰에서 보기 좋게 만든 반응형 사이트와, 관리자가 직접 내용을 올리는 관리자 화면이 함께 들어 있습니다.

- 사이트: Next.js (Vercel 에 무료로 올릴 수 있음)
- 데이터베이스, 관리자 로그인, 사진 저장: Supabase (무료 요금제로 충분)

## 들어 있는 기능

**방문자 화면**
- 홈: 수업 일정, 공지, 부위별 영상, 연구원 소개, 칼럼, 체험 후기, 사진 앨범, 지도
- 연구원 소개, 김세연 교수, KSNS/KSS 스본스도, 오시는 길
- 교육과정과 수업 일정, 수강 신청, 상담 예약
- 스본스도 영상(부위별 11개 분류, 기존 영상 232개), 칼럼, 체험 후기(방문자도 보낼 수 있고 관리자 승인 후 공개), 용품(가격 표시)
- 공지사항, 자유게시판(방문자 글쓰기), 사진과 영상(앨범, 사진 크게 보기)
- 휴대폰 화면 아래에 늘 보이는 전화, 상담 예약, 수강 신청 버튼
- 예전 구글 사이트 주소(예: /커뮤니티/공지사항)로 들어오면 새 페이지로 자동 연결

**관리자 화면** (`/admin`)
- 새 수강 신청과 상담 예약 확인, 처리 상태 바꾸기, 전화번호 눌러 바로 전화
- 수업 일정표 만들기와 고치기 (홈, 수업 안내, 수강 신청 화면에 자동 반영)
- 공지사항 쓰기(사진, 유튜브), 자유게시판 관리(숨기기, 삭제)
- 체험 후기 승인, 후기 영상은 유튜브 주소만 붙여 넣기
- 스본스도 영상: 유튜브 주소 붙여 넣고 부위 고르기
- 칼럼: 대표 사진과 본문 사진 여러 장 올리기, 본문에 `[사진1]` 이라고 적으면 그 자리에 사진이 들어감
- 용품: 사진, 이름, 가격, 설명
- 사진 앨범: 사진 여러 장 한 번에 올리기, 유튜브 영상 함께 넣기

## 처음 한 번 설치하기

### 1. Supabase 준비 (10분)
1. https://supabase.com 에서 가입하고 **New project** 를 만듭니다. (지역은 East US 추천)
2. 왼쪽 **SQL Editor** 에서 `supabase/schema.sql` 파일 내용을 전부 붙여 넣고 **Run** 을 누릅니다.
3. **Authentication > Sign In / Providers > Email** 에서 **Allow new users to sign up** 을 끕니다. (아무나 가입하지 못하게)
4. **Project Settings > API** 에서 `Project URL`, `anon public` 키, `service_role` 키를 복사해 둡니다.

### 2. 처음 내용 넣기와 관리자 계정 만들기

**가장 쉬운 방법 (프로그램 설치 없이)**
1. SQL Editor 에서 `supabase/seed.sql` 내용을 붙여 넣고 Run 합니다. (글, 영상, 사진 앨범이 들어갑니다)
2. Authentication > Users > Add user 로 관리자 이메일과 비밀번호를 만듭니다. (Auto Confirm User 체크)
3. SQL Editor 에서 `supabase/make-admin.sql` 의 이메일을 바꿔 Run 합니다.

**또는 컴퓨터에서 명령어로** (Node.js 20 이상 필요)

```bash
cp .env.example .env.local      # 그리고 .env.local 에 위에서 복사한 값을 넣습니다
npm install
npm run seed                    # 기존 사이트의 글, 영상, 사진 앨범을 넣습니다
npm run create-admin -- 이메일주소 비밀번호   # 관리자 계정 (여러 명 만들 수 있음)
npm run dev                     # http://localhost:3000 에서 확인
```

### 3. 인터넷에 올리기 (Netlify 또는 Vercel)
Netlify: Add new site > Import an existing project > GitHub > nykss-site 를 고르고, Environment variables 에 아래 값을 넣은 뒤 Deploy.

Vercel 도 같은 방법입니다.
1. 이 폴더를 GitHub 저장소로 올립니다.
2. https://vercel.com 에서 GitHub 저장소를 **Import** 합니다.
3. **Environment Variables** 에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` 세 가지를 넣고 Deploy 합니다. (`SUPABASE_SERVICE_ROLE_KEY` 는 넣지 않습니다)

### 4. nykss.com 주소 옮기기
1. Vercel 프로젝트 **Settings > Domains** 에 `www.nykss.com` 과 `nykss.com` 을 추가합니다.
2. 도메인을 산 곳(구글 도메인/Squarespace 등)의 DNS 설정에서, 지금 구글 사이트를 가리키는 기록을 Vercel 이 알려 주는 값으로 바꿉니다.
3. 몇 분에서 몇 시간 뒤 새 사이트가 열립니다. 예전 구글 사이트는 그 뒤에 내려도 됩니다.

## 자주 고치는 곳
- 전화번호, 주소, 원장님 소개: `lib/config.ts`
- 메뉴 이름: `lib/config.ts` 의 `nav`
- 색과 글자 크기: `app/globals.css` 맨 위
- 관리자 화면의 칸: `lib/admin/resources.ts`

## 참고
- Supabase 를 연결하기 전에는 사이트 위쪽에 "미리보기 모드" 띠가 보이고, `data/content.ts` 의 처음 내용만 보여 줍니다. 이때는 신청서를 받을 수 없습니다.
- 사진은 기존 구글 사이트에서 내려받아 `public/images` 에 넣었습니다. 관리자가 새로 올리는 사진은 Supabase 저장소(media)에 저장됩니다.
