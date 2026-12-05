-- 처음 내용 넣기. schema.sql 을 먼저 실행한 뒤 이 파일을 실행하세요.

begin;

insert into courses (id, name, summary, description, hours, audience, fee, sort, is_active) values
('a35b1cc9-70bc-4d2e-a852-e825ccdabb2f', '초급반 과정', '스본스도의 기본 원리와 통증 완화 체험으로 자가치유의 기초를 다집니다.', '10주 과정(스도 체험 2회 포함)으로 스본스도의 기본 원리와 실제 통증 완화 체험을 통해 자가치유력의 기초를 다집니다. 매주 뉴욕나눔터(플러싱)에서 진행합니다. 등록하시는 모든 분께 KSS 동영상 320편과 해부학 영상(USB 128GB)을 드리며, 수료 후에는 연구원 평생회원 자격이 주어집니다.', '총 12시간', '자가치유에 관심 있는 누구나', '', 1, true),
('d2bed63a-8b13-47a6-ac54-b4252c02846b', '통합고급반 과정', '배운 원리를 2인 1조 반복 실습으로 내 손의 기술로 완성하는 정규과정의 마지막 단계입니다.', '초급반에서 배운 원리를 실제 손끝의 기술로 완성하는 과정입니다. 자극 각도와 힘줄 포인트를 정확히 익히는 2인 1조 반복 집중실습으로 4주 동안 실력을 높이고, 수료 후에는 월례회에서 계속 함께 연습합니다.

주요 실습 내용
1. 스도 각도와 자극 깊이 정밀 교정
2. 2인 1조 상호실습과 반복 훈련
3. 자극 각도와 힘줄 포인트 정확히 익히기
4. 발과 발목에서 무릎, 고관절, 허리까지 전신 연결 실습

수강생 전원 특전: 원장 직접 1:1 스도 체험 2회
초급(12시간) + 통합고급(16시간) = 총 28시간 정규과정 수료와 수료증 수여', '4주 집중실습, 총 16시간', 'NYKSS 초급반 수료자', '$300 (간단한 김밥 식사 제공)', 2, true),
('9b5f2a7d-52fa-4a77-8bdf-fd315321686f', '전문인 집중 과정', '정규과정을 마친 분들을 위한 전문인 과정입니다.', '자세한 내용은 전화로 문의해 주세요.', '', '정규과정 수료자', '', 3, true);

insert into class_sessions (id, course_id, title, start_date, end_date, schedule, time_text, location, capacity, fee, status, notes, is_published) values
('468bb423-cb2d-4c34-8080-a46745a37a85', 'd2bed63a-8b13-47a6-ac54-b4252c02846b', '통합고급반 1기', '2026-12-02', '2026-12-23', '매주 수요일 (12/2, 12/9, 12/16, 12/23)', '오전 9:30 ~ 오후 1:30', '뉴욕스본스도연구원, 170-04 Northern Blvd, Flushing, NY', null, '$300 (간단한 김밥 식사 제공)', '진행 중', '원장 직접 지도, 2인 1조 집중실습', true),
('4db6c91b-e49a-44d3-9bbb-f6d3ffaed2e7', 'a35b1cc9-70bc-4d2e-a852-e825ccdabb2f', '초급반 다음 기수', null, null, '일정이 정해지면 알려 드립니다', '', '뉴욕나눔터 (플러싱)', null, '', '모집 예정', '미리 신청하시면 일정이 정해질 때 연락드립니다.', true);

insert into posts (id, board, title, body, author_name, image_url, youtube_url, is_pinned, is_hidden, created_at) values
('aea3d8b4-b25a-4bde-91b9-62c3f9e647c4', 'notice', '통합고급반 1기 모집 (12월 2일 ~ 23일, 매주 수요일)', 'NYKSS 정규과정의 마지막 단계, 통합고급반 1기를 모집합니다.

대상: NYKSS 초급반 수료자
일정: 12/2, 12/9, 12/16, 12/23 (수)
시간: 오전 9:30 ~ 오후 1:30 (4주 집중실습, 총 16시간)
장소: 뉴욕스본스도연구원, 170-04 Northern Blvd, Flushing, NY
수강료: $300 (간단한 김밥 식사 제공)
지도: 문필 원장

수강생 전원에게 원장 직접 1:1 스도 체험 2회를 드리며, 초급(12시간)과 통합고급(16시간)을 마치면 총 28시간 정규과정 수료증을 드립니다. 수료 후에도 월례회에서 계속 연습합니다.

문의와 등록: 718-414-4848 / 718-353-2537', '뉴욕스본스도연구원', '/images/site/practice-sdo.jpg', null, true, false, '2026-11-20T09:00:00-05:00'),
('596f0276-402f-40cd-9d13-0b58fb19858f', 'notice', '9월 30일 무료 공개강의 개최', 'KSS 스본스도 기본 이론과 몸의 균형, 통증의 관계, 근육과 관절의 연결 원리를 소개합니다. 현장 시연과 직접 체험도 함께 진행됩니다.

일시: 2026년 9월 30일(수) 오전 9:30 ~ 오후 12:30
장소: 기독뉴스 아카데미, 170-04 Northern Blvd, 2F
참가비: 무료 (사전 예약 필수)
문의와 예약: 718-414-4848 / 718-353-2537', '뉴욕스본스도연구원', '/images/notices/free-lecture-0930.jpg', null, false, false, '2026-09-15T09:00:00-04:00'),
('eff84114-f1f7-48d4-b68b-036975a18ff9', 'notice', '스본스도 무료 체험 안내', '스본스도를 직접 체험해 보실 수 있는 무료 체험을 진행합니다. 자세한 일정은 전화로 문의해 주세요.

문의: 718-353-2537', '뉴욕스본스도연구원', '/images/notices/free-experience.jpg', null, false, false, '2026-08-20T09:00:00-04:00'),
('7f75cb12-e7ab-4bfb-b63a-e879bed5c07c', 'review', '스본스도 체험 후기 영상', '', '뉴욕스본스도연구원', null, 'https://www.youtube.com/watch?v=5-y9fjSiAE4', true, false, '2025-10-01T09:00:00-04:00'),
('fefc217a-e982-4a57-a3b1-baf701da0de3', 'review', '스본스도 체험 후기 영상 2', '', '뉴욕스본스도연구원', null, 'https://www.youtube.com/watch?v=rIHPZshAnXk', true, false, '2025-10-01T09:00:00-04:00'),
('05f48d76-75d1-4436-b347-ef8ae083a33d', 'review', '무릎이 완전히 나아 계단도 잘 오르내립니다', '오랜만에 문안드립니다. 지긋지긋한 여름도 지나가고 선선한 날씨에 마음이 좀 누그러져 한가로움을 만끽해 봅니다.

저는 우연찮게 다른 교회의 모임에 참석하였다가 그곳에서 기독뉴스를 접하고 집에 가져와 ''발끝 오무리기'' 기사를 읽고 자기 전 몇 번 하였는데, 신기하게도 오른쪽 무릎 바깥쪽이 편해지는 것을 느껴 곧바로 KSS 스본스도 1기생으로 등록하였습니다. 무릎이 부어서 아프고 열도 있어서 걷기에 불편했는데, 지금은 완전히 나아서 정상적으로 걸을 수 있고 계단도 잘 오르내리고 있어요.

모든 것이 하나님의 은혜요 감사하며, 또한 문 목사님의 수고에 감사드립니다.', '스본스도 뉴욕 1기생 고앤', null, null, false, false, '2025-08-26T09:00:00-04:00'),
('dafbd733-a9bc-4f13-a84a-eb25ae0345e2', 'review', '신발 가게에서 스본!', '엊그제는 신발 가게에 갑자기 가게 되었다. 그 자리에서 새 신을 신은 선생님이 아래로 누르기 스본을 하라고 하셨다. 이런 곳에서도 스본이 가능한가? 잠시 머뭇거렸지만 순종했다.

결과는 놀라웠다. 여러 신발 중에 스본에 합격한 신발을 하나 선택했다.

나는 깨달았다. 스본스도가 강의실 전용이 아닌, 우리들의 실생활에 바로 적용할 수 있다는 것을!', '이추실 목사', null, null, false, false, '2025-08-26T10:00:00-04:00'),
('f2795028-9801-4150-9eed-72c4149c13d5', 'review', '맞는 신발, 생체리듬의 변화', '앗! 신발. 맞는 신발... 생체리듬의 현저한 변화가 왔어요. 화이팅!', '박수자 목사', null, null, false, false, '2025-08-27T09:00:00-04:00'),
('09ae8d5d-e056-43a7-8b9b-0d4656e0fd3c', 'review', '맨눈으로 작은 그림이 보였습니다', '저는 녹내장과 황반변성으로 차츰 실명되는 위기의 환자입니다. 그래서 안경을 끼어야만 보이는 그림 속의 작은 얼굴의 눈이 오늘 아침엔 맨눈으로도 보이지 않겠어요! 와우!

문필 선생님의 스본스도 덕분입니다. 감사합니다.', '이추실 목사', null, null, false, false, '2025-09-10T09:00:00-04:00'),
('039f2ea3-51ed-4ba1-b8a7-2dc4881ae9f9', 'review', '쇠붙이가 근육을 느리게 한다는 것을 스본으로 확인', '어제 65세 여성이 회원 가입하고 스본스도를 받았습니다. 미용실을 경영하고 계시는 분인데 왼쪽 무릎 통증이 있어서 소개받고 오셨습니다. 8년 전 왼쪽 팔 수술을 해서 두 곳에 수술 자국이 길게 있었습니다.

발 스본을 해 보니 오른쪽과 왼쪽 모두 근육이 느린 것을 알게 되었습니다. 그래서 쓰고 있던 안경에 절연테이프를 붙이고 다시 스본을 하니 무릎 구부리기 같은 동작에서 근육의 힘이 강해졌습니다. 인체에는 생체전류가 흐르고, 쇠붙이가 근육의 힘과 속도를 느리게 한다는 것을 설명해 드렸습니다.', '문필', null, null, false, false, '2025-09-26T09:00:00-04:00');

insert into video_categories (id, slug, name, description, sort) values
('0655c05e-fcaa-47c3-8b04-7325035474e8', 'ksns-theory', 'KSNS 이론', '김세연 교수의 KSNS 이론 강의', 1),
('99eefa6a-f35e-400f-87d2-bc5002ee19ff', 'foot-ankle', '발과 발목', '족저근막염, 무지외반증, 아킬레스 통증', 2),
('bdef5bc8-0c36-4510-a77f-de9b4f34bc30', 'knee', '무릎', '관절염, 연골 파열, 무릎 통증', 3),
('7b3be2a2-8f10-436d-acd6-81e15a812a17', 'hip-pelvis', '고관절과 골반', '고관절, 천장관절, 치골 통증', 4),
('08adaa4c-5325-49f5-b284-88ef45da24dd', 'back-disc', '허리 디스크', '허리 통증, 디스크, 척추 협착증', 5),
('5246e85e-f60d-4548-97e2-83f87b905baa', 'neck-head', '목, 경추, 두통', '목 디스크, 두통, 어지럼증', 6),
('80f4785c-3f9e-474d-878c-b160437eaccc', 'hand-arm', '손, 손목, 팔', '어깨, 오십견, 엘보, 손목', 7),
('bb796570-194f-4c29-b412-67bb6f71367f', 'internal', '내장기관과 호흡기', '천식, 심장, 소화기, 당뇨, 감기', 8),
('1a07b7fb-c845-4a90-968b-d608e5dc889b', 'whole-body', '전신 통증', '다발성경화증, 섬유근육통, 대상포진', 9),
('ca26d6f2-92ae-42b6-b122-ea1e827424f3', 'sbon-method', '스본 방법', '스본으로 원인을 찾는 방법', 10),
('18878ced-195d-4947-b479-f153f2e2359a', 'exercise', '스본스도 후 운동', '집에서 하는 운동 방법', 11);

insert into videos (id, category_id, title, youtube_url, sort, is_featured, created_at) values
('8f701554-c631-4e6f-a15d-0962d07fb7a4', '0655c05e-fcaa-47c3-8b04-7325035474e8', 'KOREA 0', 'https://www.youtube.com/watch?v=LScRIMloZzQ', 1, false, '2025-01-01T00:00:00Z'),
('7131b45c-1a4d-494d-8869-fc74660751bb', '0655c05e-fcaa-47c3-8b04-7325035474e8', '1. Korea 1-1', 'https://www.youtube.com/watch?v=DMfetAXZhuc', 2, false, '2025-01-01T00:00:00Z'),
('0dce8d03-5abe-45a9-ab49-17bab0821cc9', '0655c05e-fcaa-47c3-8b04-7325035474e8', '2. korea1-2', 'https://www.youtube.com/watch?v=ePxOVRuncV4', 3, false, '2025-01-01T00:00:00Z'),
('dbadf23e-e71e-40f8-a043-9b05117d88e3', '0655c05e-fcaa-47c3-8b04-7325035474e8', '3. korea 1-3', 'https://www.youtube.com/watch?v=e3VXD8P5B0s', 4, false, '2025-01-01T00:00:00Z'),
('60286b13-762f-475d-a471-df020d7ec546', '0655c05e-fcaa-47c3-8b04-7325035474e8', '4. 발 신경 근육 통증 1', 'https://www.youtube.com/watch?v=DM5JJG__Ku8', 5, false, '2025-01-01T00:00:00Z'),
('66317da3-e02b-46a1-93c0-41f321456e18', '0655c05e-fcaa-47c3-8b04-7325035474e8', '5. 발 신경 근육 통증 2', 'https://www.youtube.com/watch?v=Nyuz9rz6sDA', 6, false, '2025-01-01T00:00:00Z'),
('8a502861-4ef2-4547-a567-d1912655ecf3', '0655c05e-fcaa-47c3-8b04-7325035474e8', '6. Golf sport 1', 'https://www.youtube.com/watch?v=aowsFTtNask', 7, false, '2025-01-01T00:00:00Z'),
('92307aed-5d89-4a52-a489-6e0cfc5cc475', '0655c05e-fcaa-47c3-8b04-7325035474e8', '7. Golf sport 2', 'https://www.youtube.com/watch?v=e4iDSt7B-TM', 8, false, '2025-01-01T00:00:00Z'),
('91c9b5a7-2ce1-4de3-a075-996b579f81b4', '0655c05e-fcaa-47c3-8b04-7325035474e8', '8. Golf sport 3', 'https://www.youtube.com/watch?v=ubRdL3vmZtc', 9, false, '2025-01-01T00:00:00Z'),
('1c946586-43ed-40e7-b239-503628b0cd0a', '0655c05e-fcaa-47c3-8b04-7325035474e8', '9. 발 환자 대면 1', 'https://www.youtube.com/watch?v=BHtiQIiaTAc', 10, false, '2025-01-01T00:00:00Z'),
('26614780-d70a-48b1-b751-19e1f803b964', '0655c05e-fcaa-47c3-8b04-7325035474e8', '10. 발 환자 대면 2', 'https://www.youtube.com/watch?v=E3Ep6nXMQ8I', 11, false, '2025-01-01T00:00:00Z'),
('86b7dd8e-148f-437c-a798-ecb2dbc717bb', '0655c05e-fcaa-47c3-8b04-7325035474e8', '11. KSS 치료능력', 'https://www.youtube.com/watch?v=Z7ftkzZSjMk', 12, false, '2025-01-01T00:00:00Z'),
('0c1a976d-caf8-46d8-a7d4-524aa08ab901', '0655c05e-fcaa-47c3-8b04-7325035474e8', '12. KSNS 특성', 'https://www.youtube.com/watch?v=AUZXYpGSOMg', 13, false, '2025-01-01T00:00:00Z'),
('cee765f5-4226-4448-a0b2-7114c785e132', '0655c05e-fcaa-47c3-8b04-7325035474e8', '13. 새로 만든 의학용어', 'https://www.youtube.com/watch?v=RftDHyiWrn8', 14, false, '2025-01-01T00:00:00Z'),
('cf2b1d5e-a960-490c-8328-094baa802e05', '0655c05e-fcaa-47c3-8b04-7325035474e8', '14. 12 KSNS 법칙 1, 2', 'https://www.youtube.com/watch?v=cu3r_JfWxB8', 15, false, '2025-01-01T00:00:00Z'),
('d39ec74d-13ff-414e-b546-ea74ecf7e64d', '0655c05e-fcaa-47c3-8b04-7325035474e8', '15. 12 KSNS 법칙 3, 4', 'https://www.youtube.com/watch?v=2H5upClKwMU', 16, false, '2025-01-01T00:00:00Z'),
('0965832d-eb5d-482b-afdc-a65c20eb8864', '0655c05e-fcaa-47c3-8b04-7325035474e8', '16. 12 KSNS 법칙 5, 6, 7, 8', 'https://www.youtube.com/watch?v=xIwmEVibmEc', 17, false, '2025-01-01T00:00:00Z'),
('4558f2c3-0c8e-4718-8b24-ee42920a8858', '0655c05e-fcaa-47c3-8b04-7325035474e8', '17. 알레르기 스본, 스도 1', 'https://www.youtube.com/watch?v=DdvDcibCGV8', 18, false, '2025-01-01T00:00:00Z'),
('1820e899-d8b7-44fa-bc67-9d0896234ff8', '0655c05e-fcaa-47c3-8b04-7325035474e8', '18. 알레르기 스본, 스도 2', 'https://www.youtube.com/watch?v=bP8am3qUEro', 19, false, '2025-01-01T00:00:00Z'),
('94b08bac-5ea4-4ba3-a5da-ff4c17199a15', '0655c05e-fcaa-47c3-8b04-7325035474e8', '19. 알레르기와 만성 이빨 통증', 'https://www.youtube.com/watch?v=i7A68Kg4FmU', 20, false, '2025-01-01T00:00:00Z'),
('19b39571-9dd2-4217-b7f2-b56f0625bdc1', '0655c05e-fcaa-47c3-8b04-7325035474e8', '20. 만성 고질 마른 목 기침 스본, 스도', 'https://www.youtube.com/watch?v=dw1diO-1Xig', 21, false, '2025-01-01T00:00:00Z'),
('da9f6236-1557-44d8-81d5-7c840048ea2a', '0655c05e-fcaa-47c3-8b04-7325035474e8', '21. 발가락 숨겨진 비밀', 'https://www.youtube.com/watch?v=q2LdR6m-wBk', 22, false, '2025-01-01T00:00:00Z'),
('c120dac2-2199-4da2-9d43-b7206d3cf0ba', '0655c05e-fcaa-47c3-8b04-7325035474e8', '22. 발 병 스본 진단, 스도 치료', 'https://www.youtube.com/watch?v=qjo25Op6kJM', 23, false, '2025-01-01T00:00:00Z'),
('1d7540fc-53d5-4a26-b367-2811805bbb84', '0655c05e-fcaa-47c3-8b04-7325035474e8', '23. 발바닥, 아킬레스 통증 스본, 스도', 'https://www.youtube.com/watch?v=NcNzGIAbBrA', 24, false, '2025-01-01T00:00:00Z'),
('319e1cc4-0bbd-4a24-8655-14c03443330b', '0655c05e-fcaa-47c3-8b04-7325035474e8', '24. 발, 고관절 통증 1', 'https://www.youtube.com/watch?v=Sla8Pc-A79o', 25, false, '2025-01-01T00:00:00Z'),
('06e8b822-127c-4449-90c2-9a0263efc277', '0655c05e-fcaa-47c3-8b04-7325035474e8', '25. 고관절 스본 2', 'https://www.youtube.com/watch?v=4noQknLZ9w8', 26, false, '2025-01-01T00:00:00Z'),
('915288ea-12c5-4a51-9929-b6bd54dd2d6d', '0655c05e-fcaa-47c3-8b04-7325035474e8', '26. 고관절 스본, 스도 3', 'https://www.youtube.com/watch?v=z81_QAWFKx4', 27, false, '2025-01-01T00:00:00Z'),
('49100081-ec56-4867-85b4-9de8adb9a5f7', '0655c05e-fcaa-47c3-8b04-7325035474e8', '28. 발목 자주 삐고 아프다, 만성통증 원인', 'https://www.youtube.com/watch?v=sRoRdlmaJR0', 28, false, '2025-01-01T00:00:00Z'),
('25cbd309-a922-47b8-8dee-ada1b90d1739', '0655c05e-fcaa-47c3-8b04-7325035474e8', '29. 발에 통증 위치', 'https://www.youtube.com/watch?v=LlvovJIfpi8', 29, false, '2025-01-01T00:00:00Z'),
('e701629b-db5e-4a6b-8beb-d4d61802c984', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '39. 무릎, 발 근육이 빨리 피곤해지고 힘이 없어지다', 'https://www.youtube.com/watch?v=Uzp-bVvPT-4', 1, false, '2025-01-01T00:00:00Z'),
('92c61c8f-0f2c-4362-b1c0-99c001451ad0', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '44. 무지외반증 수술 후 20년간 통증', 'https://www.youtube.com/watch?v=XC2tD7fZEOA', 2, false, '2025-01-01T00:00:00Z'),
('b613e1f4-d6fc-4d1d-a4e8-eccb14eef294', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '47. 족저근막염, 무지외반증 20년 통증', 'https://www.youtube.com/watch?v=7l5ta-Yjfpk', 3, false, '2025-01-01T00:00:00Z'),
('bc7c6327-4ee2-43cf-9182-761aa7215393', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '51. 족저근막염 발뒤꿈치 1년 통증', 'https://www.youtube.com/watch?v=vmIVJPEi-aI', 4, false, '2025-01-01T00:00:00Z'),
('fc52935f-a8dd-462b-a35d-2d99921ae50e', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '53. 족저근막염과 발바닥 통증 원인', 'https://www.youtube.com/watch?v=z3TZ5gREKX8', 5, false, '2025-01-01T00:00:00Z'),
('7bb17280-489d-41dc-9edb-d41b691ffaa6', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '60. 족저근막염 발바닥 중간 안쪽 10년 통증', 'https://www.youtube.com/watch?v=k71ZJf7FfUE', 6, false, '2025-01-01T00:00:00Z'),
('321fc456-8756-4359-b086-6c71610f1e74', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '63. 무지외반증 40년, 5번 치료 후', 'https://www.youtube.com/watch?v=-VMzJGn9Dxc', 7, false, '2025-01-01T00:00:00Z'),
('9b4321b5-3b9b-4e1a-b719-eb54ba775924', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '65. 발근육 힘없고 아킬레스 통증', 'https://www.youtube.com/watch?v=kG9CWjFmQ1k', 8, false, '2025-01-01T00:00:00Z'),
('70d814ef-ca27-475a-8116-f8b0d63983e2', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '67. 발뒤꿈치 통증과 각질, 독특한 원인', 'https://www.youtube.com/watch?v=K88WQ3sOHPM', 9, false, '2025-01-01T00:00:00Z'),
('b60e9f29-664c-4520-a479-79e901512699', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '72. 아킬레스 18개월 통증, 수술 없는 자연 치료', 'https://www.youtube.com/watch?v=_HBRuhecapo', 10, false, '2025-01-01T00:00:00Z'),
('20a87ab9-debb-425d-99d2-4994c2802984', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '75. 발등 통증, 수술 없이 교정되다', 'https://www.youtube.com/watch?v=O6L838EoWoM', 11, false, '2025-01-01T00:00:00Z'),
('0786317a-89f9-44fe-adaf-49a7f7acfa9a', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '80. 내성 발톱, 집에서 할 수 있는 방법', 'https://www.youtube.com/watch?v=cLgBnwV_BtQ', 12, false, '2025-01-01T00:00:00Z'),
('71494404-ccd2-487c-8893-8f8d7bc76cae', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '81. 통풍 엄지발가락 관절 통증', 'https://www.youtube.com/watch?v=DtWx0BJNxjw', 13, false, '2025-01-01T00:00:00Z'),
('01eb8149-17f6-42e6-b803-349d1b6df8d8', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '83. 퇴행성 무릎관절염, 아킬레스 염증', 'https://www.youtube.com/watch?v=RuUXAvdKY84', 14, false, '2025-01-01T00:00:00Z'),
('61127688-4e3c-4385-9561-fc466ca9d42a', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '90. 아킬레스 통증, 15분 이상 걷지 못함', 'https://www.youtube.com/watch?v=tJ7Pclgf2Hw', 15, false, '2025-01-01T00:00:00Z'),
('f0038f5c-596b-4f99-9da2-2f9434a06c86', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '102. 발등 통증, 발 사고 1년', 'https://www.youtube.com/watch?v=bujER_J0zzE', 16, false, '2025-01-01T00:00:00Z'),
('d183af50-0051-4e67-ab8a-6c15f128424c', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '105. 무지외반증, 족저근막염 15년 통증', 'https://www.youtube.com/watch?v=nVQ61Qk3ZeA', 17, false, '2025-01-01T00:00:00Z'),
('063c0376-1fd2-412f-bafd-4d057ecd5e8f', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '107. 아킬레스 통증 40년, 한 번 치료 후', 'https://www.youtube.com/watch?v=USkLsKzEAqo', 18, false, '2025-01-01T00:00:00Z'),
('af981781-3122-47e0-a458-904e92f7ef84', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '111. 발목 관절 퇴행성 통증 5년', 'https://www.youtube.com/watch?v=yS5ZJrf2ycY', 19, false, '2025-01-01T00:00:00Z'),
('af954622-e5a9-4458-a1dd-4f8cc2a96a88', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '112. 지간신경염 1년 넘게 통증', 'https://www.youtube.com/watch?v=ZArvrrHlxoI', 20, false, '2025-01-01T00:00:00Z'),
('d05a1992-9900-41e9-966b-dc4d69a29640', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '113. 발바닥, 발목관절 통증 10년', 'https://www.youtube.com/watch?v=pqPlyht32XA', 21, false, '2025-01-01T00:00:00Z');

insert into videos (id, category_id, title, youtube_url, sort, is_featured, created_at) values
('6b7e49ac-7f7e-4135-8f1a-957099568ba6', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '126. 발뒤꿈치와 아킬레스 통증', 'https://www.youtube.com/watch?v=TdkKcOPZOsg', 22, false, '2025-01-01T00:00:00Z'),
('85ca484a-8c97-4a5b-9f7f-69251e003b05', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '131. 무릎 관절염, 무지외반증', 'https://www.youtube.com/watch?v=dVDJ3TcShBM', 23, false, '2025-01-01T00:00:00Z'),
('132548cc-8038-442c-b294-6de2278a32b8', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '134. 족저근막염 16년, 한 번 스본, 스도', 'https://www.youtube.com/watch?v=EtTAE0mvfsg', 24, false, '2025-01-01T00:00:00Z'),
('51eb6344-1856-4fd2-ae01-74ff879faccd', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '168. 족저근막염 20년, 새로운 스본', 'https://www.youtube.com/watch?v=A6ePilHBdaM', 25, false, '2025-01-01T00:00:00Z'),
('2b4bcb2a-8fcd-4fec-a7bb-7da44fcc842d', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '187. 앞발 족저근막염 4~5년 통증', 'https://www.youtube.com/watch?v=Uy77iZsiYLM', 26, false, '2025-01-01T00:00:00Z'),
('bf979329-8ebe-4774-80bc-d2d3ae27b242', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '188. 고관절염 10년, 발뒤꿈치 아킬레스 15년', 'https://www.youtube.com/watch?v=MOG6_hMLapA', 27, false, '2025-01-01T00:00:00Z'),
('161c7a5c-2ffa-490b-9baa-2fd19db40ef0', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '196. 아킬레스, 족저근막염 4~5년 고통', 'https://www.youtube.com/watch?v=PUMqj3ob6dA', 28, false, '2025-01-01T00:00:00Z'),
('8b31f144-0734-4a6e-93a4-29f38afed7ff', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '203. 아킬레스 족저근막염 15년', 'https://www.youtube.com/watch?v=B3LQzhcrTzY', 29, false, '2025-01-01T00:00:00Z'),
('b6e8353f-b6ef-49c6-bc6c-b53dd3b7aef6', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '214. 엄마가 자녀들을 고통에서 구하면', 'https://www.youtube.com/watch?v=bH8oRJfuiV4', 30, false, '2025-01-01T00:00:00Z'),
('38059c6b-d3ae-49ba-b572-ae8c085c5439', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '241. 발목 부종 원인 분석, 스본, 스도', 'https://www.youtube.com/watch?v=_wQ1X02au6s', 31, false, '2025-01-01T00:00:00Z'),
('252a005e-afc8-43d7-a17d-b65730ece9dc', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '243. 천식 4년, 무릎 10년 고통', 'https://www.youtube.com/watch?v=XcP_v7vy21Q', 32, false, '2025-01-01T00:00:00Z'),
('8e84b20c-0e59-419a-a6f8-d5730a4af784', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '247. 명절은 가족건강 스본, 스도의 날', 'https://www.youtube.com/watch?v=aYUecZQknyo', 33, false, '2025-01-01T00:00:00Z'),
('073b8126-8ef9-45d5-9a83-a533ab4057b8', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '249. 정형외과 간호사의 판단과 스본, 스도 비교', 'https://www.youtube.com/watch?v=NjZtIn6jsew', 34, false, '2025-01-01T00:00:00Z'),
('079bd7ca-0827-48ca-8c66-c951ece3839b', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '251. 불명확한 원인, 39세 2년간 통증', 'https://www.youtube.com/watch?v=jdHg929yA7M', 35, false, '2025-01-01T00:00:00Z'),
('387e223a-cdbf-40ac-879d-c226a164acd6', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '259. 85세 남자 무기력, 서면 중심 잃음', 'https://www.youtube.com/watch?v=Rexu3mRfQSQ', 36, false, '2025-01-01T00:00:00Z'),
('283d4b14-b966-4a8b-9eb3-0f3f08bc9f7c', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '262. 발뒤꿈치 통증 10년, 4번 스본, 스도', 'https://www.youtube.com/watch?v=IEEBX2fZ1FQ', 37, false, '2025-01-01T00:00:00Z'),
('6f9d4fa7-0812-4a1e-944d-d40f90a40960', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '265. 무지외반증 수술 6년 후 통증', 'https://www.youtube.com/watch?v=jbTrV-TU7Ww', 38, false, '2025-01-01T00:00:00Z'),
('6b6d9b7d-a02f-4dd9-93c6-ec4689dd307f', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '271. 6년간 아킬레스 통증, 두 번 스도', 'https://www.youtube.com/watch?v=_Wdopwsnzrs', 39, false, '2025-01-01T00:00:00Z'),
('13fefbf3-b7ec-40eb-a62e-e001e3cdd022', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '285. 내 딸의 무지외반증', 'https://www.youtube.com/watch?v=lz4X9yRmihg', 40, false, '2025-01-01T00:00:00Z'),
('3e37da6c-c217-4b68-a496-ea6f2c5fc587', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '292. 발등 주름살 25년간', 'https://www.youtube.com/watch?v=tkBRWA6ZlpM', 41, false, '2025-01-01T00:00:00Z'),
('33342187-1ab9-4fe5-9463-c1e47588e9e1', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '298. 발 혈액순환 장애', 'https://www.youtube.com/watch?v=wl3SkM7fF-w', 42, false, '2025-01-01T00:00:00Z'),
('e6f1719f-1be8-48cd-aa00-b4c9bbcd1e77', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '303. 좁은 구두가 병을 만든다', 'https://www.youtube.com/watch?v=UVO8Bqg1UFE', 43, false, '2025-01-01T00:00:00Z'),
('a009bbb1-c75b-443f-b065-fbbe2074ffe6', '99eefa6a-f35e-400f-87d2-bc5002ee19ff', '307. 무지외반증 수술 판정 오진', 'https://www.youtube.com/watch?v=wTJIVHHiL5k', 44, false, '2025-01-01T00:00:00Z'),
('6b6c160f-3cb0-4072-a400-835796690593', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '39. 무릎, 발 근육이 빨리 피곤해지다', 'https://www.youtube.com/watch?v=Uzp-bVvPT-4', 1, false, '2025-01-01T00:00:00Z'),
('74124720-b18c-44d4-b96c-ef4b4858b9de', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '50. 무릎 뒤 안쪽 염증(베이커 낭종)', 'https://www.youtube.com/watch?v=9ml8IfGsUaI', 2, false, '2025-01-01T00:00:00Z'),
('13443a62-52a6-4310-8240-3884416acc16', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '64. 무릎 수술 판정, 약과 수술 없이 4~5번 치료', 'https://www.youtube.com/watch?v=G7gtkWxHM1I', 3, true, '2025-01-01T00:00:00Z'),
('03d2b9ef-a29a-44df-9f93-d699dd6adcc9', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '73. X다리, 수술 예정 11세', 'https://www.youtube.com/watch?v=iJ33Q2uUzko', 4, false, '2025-01-01T00:00:00Z'),
('aaad5a22-7076-43db-8473-7321e2658d9e', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '76. 무릎관절 20년, 11번 수술', 'https://www.youtube.com/watch?v=_cuILSIwRIk', 5, false, '2025-01-01T00:00:00Z'),
('5b025290-1c22-4e67-aeb9-f77a6fa58cbf', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '77. 무릎 연골 파손 수술 판정, 수술 없이 스본, 스도', 'https://www.youtube.com/watch?v=3IagD5ROoHk', 6, false, '2025-01-01T00:00:00Z'),
('79b1c143-2123-4396-b024-8449a83cb142', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '106. 무릎 안쪽 연골, 계단 오르내릴 때 통증', 'https://www.youtube.com/watch?v=ds4_im6l97c', 7, false, '2025-01-01T00:00:00Z'),
('7839f155-c11c-4694-bbbe-94b3141a6a7e', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '110. 무릎 뒤 안쪽 통증 4년간', 'https://www.youtube.com/watch?v=yq_JW5exdc8', 8, false, '2025-01-01T00:00:00Z'),
('f3eb3b63-b52a-4a50-b642-c913e21e71f4', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '119. 두 무릎 통증, 수술 없이 5번 스본, 스도', 'https://www.youtube.com/watch?v=5gqnI2wJ5TY', 9, false, '2025-01-01T00:00:00Z'),
('7de2f5ba-8f58-42a9-accf-9b791087fdfb', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '141. 퇴행성 관절염, 무릎 뒤 물이 참', 'https://www.youtube.com/watch?v=IKdJFuYgqrc', 10, false, '2025-01-01T00:00:00Z'),
('76c1c646-0694-48a8-a7e6-d26a768742e5', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '165. 수술 후 20년간 발가락 구부리는 힘을 잃음', 'https://www.youtube.com/watch?v=uCw39juK3CA', 11, false, '2025-01-01T00:00:00Z'),
('6bae9400-c747-4b2f-b455-b93033d255bf', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '181. 무릎 50년간 부자유롭고 압박감', 'https://www.youtube.com/watch?v=-flDJU_zd9Y', 12, false, '2025-01-01T00:00:00Z'),
('a2b598e9-d400-4681-8d84-da8f4d3266f0', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '186. 무릎 수술 권유, 5년간 견디다', 'https://www.youtube.com/watch?v=1e7tZAC5cDU', 13, false, '2025-01-01T00:00:00Z'),
('639e3204-8294-4061-944a-d372959da853', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '194. 무릎 10년, 연골 파열', 'https://www.youtube.com/watch?v=egktS2v-nrU', 14, false, '2025-01-01T00:00:00Z'),
('a1694341-c71a-473a-9049-1c5c710b40f1', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '198. 32세 무릎 통증 4~5년, 원인 불명', 'https://www.youtube.com/watch?v=kN4Ye7e6AB4', 15, false, '2025-01-01T00:00:00Z'),
('e8f2ae2e-1482-44b4-8c0c-d7944d48b45e', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '218. 인공관절 수술 판정, 3번 스본, 스도 후', 'https://www.youtube.com/watch?v=stpW_6208U8', 16, false, '2025-01-01T00:00:00Z'),
('3779210d-4245-4dab-9980-95b09e20d871', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '242. 무릎 2번 수술 후 계속 통증', 'https://www.youtube.com/watch?v=P3LiKG1MYQU', 17, false, '2025-01-01T00:00:00Z'),
('afa55060-5c24-4424-a723-51d35142459a', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '245. 무릎 통증 1년 반, 5번 스본, 스도', 'https://www.youtube.com/watch?v=AXgMnJsGl8E', 18, false, '2025-01-01T00:00:00Z'),
('55eb8da1-68c9-48c0-b66a-71deb329d394', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '256. 무릎 연골, 십자인대 재수술 판결', 'https://www.youtube.com/watch?v=HitJSGTWXn4', 19, false, '2025-01-01T00:00:00Z'),
('9bbe421a-1f95-4279-8d95-277870a5b104', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '257. 무릎 연골 파열 4개월 쌍지팡이', 'https://www.youtube.com/watch?v=CZT1x34YOMM', 20, false, '2025-01-01T00:00:00Z'),
('0d378029-0d44-430b-ace5-f2da3aeaab33', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '272. 무릎에 물이 차고 수술 후 통증', 'https://www.youtube.com/watch?v=M0X-UXVHjcY', 21, false, '2025-01-01T00:00:00Z'),
('f795f889-077e-4720-8a14-2ebec0375630', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '286. 무릎 골수염, 시각을 통한 스본', 'https://www.youtube.com/watch?v=KnEr0JHrLck', 22, false, '2025-01-01T00:00:00Z'),
('882d4626-d390-42a6-90cd-f7e1a9cf4656', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '289. 무릎 연골 파열, 수술 없는 스본, 스도', 'https://www.youtube.com/watch?v=QiEXW-Lq89k', 23, false, '2025-01-01T00:00:00Z'),
('bea5b98f-8fa8-4931-a9f4-fb5afd821473', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '290. 무릎 연골 파열, 수술 없이', 'https://www.youtube.com/watch?v=C6--7D8p3pU', 24, false, '2025-01-01T00:00:00Z'),
('ecd40323-adb2-437a-83e6-37ac45ed4a55', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '316. 잘못된 무릎 수술 후 또 통증', 'https://www.youtube.com/watch?v=2bYPmNgOHWU', 25, false, '2025-01-01T00:00:00Z'),
('23570abe-9743-4f48-a3f4-494602a0181a', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '323. 30년 무릎 굽힘 통증', 'https://www.youtube.com/watch?v=ohlxY_u3J_k', 26, false, '2025-01-01T00:00:00Z'),
('6bcab8ec-76c8-401c-91cb-28b3db50cd3f', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '325. 무릎 관절염과 인공관절', 'https://www.youtube.com/watch?v=w-Gi2bz4S9o', 27, false, '2025-01-01T00:00:00Z');

insert into videos (id, category_id, title, youtube_url, sort, is_featured, created_at) values
('98feb394-6049-4e22-8acc-b58e51f2dd62', 'bdef5bc8-0c36-4510-a77f-de9b4f34bc30', '327. 안쪽 반월판, 수술 없이', 'https://www.youtube.com/watch?v=OQYAW_h6uDs', 28, false, '2025-01-01T00:00:00Z'),
('9a6aa590-7305-496a-b3a7-deab5f7d5afe', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '32. 고관절 6개월 초기 단계', 'https://www.youtube.com/watch?v=ct2YqyQSzCo', 1, true, '2025-01-01T00:00:00Z'),
('c788d336-5a4b-4f47-867a-6ba4fb7f3a41', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '40. 수술 후유증 85세, 3번 치료 후', 'https://www.youtube.com/watch?v=Aq8EMLHYF8c', 2, false, '2025-01-01T00:00:00Z'),
('d8f7e550-29cc-4e74-8798-68ce9657d696', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '79. 인공고관절 양쪽 수술 후 20년 통증', 'https://www.youtube.com/watch?v=67vVF9mR6WQ', 3, false, '2025-01-01T00:00:00Z'),
('3d8e0cfb-3585-48e1-b9fa-0f057d627813', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '87. 고관절 염증 6년 통증 73세', 'https://www.youtube.com/watch?v=nsMBI4eThYQ', 4, false, '2025-01-01T00:00:00Z'),
('0d51d673-17e2-4665-9d42-4d20e76dd5b9', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '98. 만성 피곤증, 당뇨, 고관절, 발뒤꿈치', 'https://www.youtube.com/watch?v=PUZa4ZL86wg', 5, false, '2025-01-01T00:00:00Z'),
('3b1698ac-a16c-418d-baaa-0d8e7232f1e8', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '114. 치골염 3년간 통증', 'https://www.youtube.com/watch?v=M_1aDWqb2BA', 6, false, '2025-01-01T00:00:00Z'),
('52a6d40e-1b35-40a1-90bf-dd6d0a8658e5', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '163. 운동이 도리어 병을 만들다', 'https://www.youtube.com/watch?v=x5oHzmCszOA', 7, false, '2025-01-01T00:00:00Z'),
('8935a8b9-1fa0-4389-ac49-a6138b199b4e', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '171. 천장관절 통증 3개월', 'https://www.youtube.com/watch?v=nun-hConIFQ', 8, false, '2025-01-01T00:00:00Z'),
('3f45752b-e8e9-4ec8-a0f5-6bd52d6e6569', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '225. 41세 고관절, 허리 디스크, 발목', 'https://www.youtube.com/watch?v=ize7HDLHp2w', 9, false, '2025-01-01T00:00:00Z'),
('02ac8672-bb0f-4866-8bd6-aa3ef4a3d6bb', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '318. 오진, 20년 고관절 통증', 'https://www.youtube.com/watch?v=ZhsCKREhuW0', 10, false, '2025-01-01T00:00:00Z'),
('5133e947-685e-4503-8a38-d6d8f4d9cada', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '332. 4살부터 평생 통증', 'https://www.youtube.com/watch?v=xNKcV--29c4', 11, false, '2025-01-01T00:00:00Z'),
('9a037234-7bfb-4b51-85cf-ac9694c789cd', '7b3be2a2-8f10-436d-acd6-81e15a812a17', '347. 치골과 천장관절 통증', 'https://www.youtube.com/watch?v=iPWN6C7zmmY', 12, false, '2025-01-01T00:00:00Z'),
('799fe939-0952-40dc-bdd2-49d69dad55d7', '08adaa4c-5325-49f5-b284-88ef45da24dd', '31. 허리 통증 8년, 오래 서 있으면 아프다', 'https://www.youtube.com/watch?v=Piu_Go_xVTI', 1, true, '2025-01-01T00:00:00Z'),
('e9b09f88-fecc-42e9-a8da-6deb31b9adca', '08adaa4c-5325-49f5-b284-88ef45da24dd', '48. 허리 통증 10년, 짧은 양말과 작은 구두가 원인', 'https://www.youtube.com/watch?v=FZyY61vArZk', 2, false, '2025-01-01T00:00:00Z'),
('6a7b7d67-06d4-49c4-bd70-a4a8b202295a', '08adaa4c-5325-49f5-b284-88ef45da24dd', '49. 자연 속에 사는 아프리카에는 허리병이 없다', 'https://www.youtube.com/watch?v=aArY6Uw8n3A', 3, false, '2025-01-01T00:00:00Z'),
('f07c8a60-ff70-4833-bc76-97d9975f3476', '08adaa4c-5325-49f5-b284-88ef45da24dd', '61. 허리 디스크 수술 후 25년', 'https://www.youtube.com/watch?v=I6mt9qIfd4Y', 4, false, '2025-01-01T00:00:00Z'),
('90cdf0bd-0025-4916-823e-6fa5f9a138c7', '08adaa4c-5325-49f5-b284-88ef45da24dd', '89. 척추 협착증 수술 예정, 스본스도 6번', 'https://www.youtube.com/watch?v=LmrYurUq8DY', 5, false, '2025-01-01T00:00:00Z'),
('5e1742e6-0c92-4500-8a3e-6dd84c603ff0', '08adaa4c-5325-49f5-b284-88ef45da24dd', '91. 허리 통증 30년', 'https://www.youtube.com/watch?v=VWJO0PLKkUA', 6, false, '2025-01-01T00:00:00Z'),
('0115951d-a5a9-433e-b189-f2a244b31b78', '08adaa4c-5325-49f5-b284-88ef45da24dd', '94. 척추 협착증, 설 수 없는 통증', 'https://www.youtube.com/watch?v=hFw75XRkAEU', 7, false, '2025-01-01T00:00:00Z'),
('b2ba032d-ca2b-4bc8-82cb-08f42f3da221', '08adaa4c-5325-49f5-b284-88ef45da24dd', '100. 허리 통증 10년 이상, 3번 후 재발 없음', 'https://www.youtube.com/watch?v=HYTrO8RVpco', 8, false, '2025-01-01T00:00:00Z'),
('41ccc099-9e41-4bec-a626-792d17ac6379', '08adaa4c-5325-49f5-b284-88ef45da24dd', '118. 문명사회에서 생긴 병들', 'https://www.youtube.com/watch?v=JxKK6uZggDM', 9, false, '2025-01-01T00:00:00Z'),
('4679b772-dd2e-4f86-b4d8-133157213eac', '08adaa4c-5325-49f5-b284-88ef45da24dd', '121. 척추 통증 2년, 주사를 거절하고 견디다', 'https://www.youtube.com/watch?v=-pW6F0sNbe0', 10, false, '2025-01-01T00:00:00Z'),
('5bf4d61c-3b3d-44b1-9c11-cb5a2c4c418e', '08adaa4c-5325-49f5-b284-88ef45da24dd', '148. 36세 남자 17년간 허리 통증', 'https://www.youtube.com/watch?v=2FP-4ldOcuo', 11, false, '2025-01-01T00:00:00Z'),
('cba82166-ab91-466d-a5c6-c345cd3bd945', '08adaa4c-5325-49f5-b284-88ef45da24dd', '164. 척추 협착증 고질병의 특수 원인', 'https://www.youtube.com/watch?v=mEupm_VTCJg', 12, false, '2025-01-01T00:00:00Z'),
('ee0f7c10-d949-4c4f-bb56-18936bb3e23a', '08adaa4c-5325-49f5-b284-88ef45da24dd', '199. 10년간 허리 통증, 한 번 스본스도', 'https://www.youtube.com/watch?v=U3haz1tdegY', 13, false, '2025-01-01T00:00:00Z'),
('d85a3ba7-cd38-4027-8827-2614f4ca504b', '08adaa4c-5325-49f5-b284-88ef45da24dd', '208. 허리 통증 5년, 1년은 밤잠을 못 자다', 'https://www.youtube.com/watch?v=TP8eTzqKiMg', 14, false, '2025-01-01T00:00:00Z'),
('f04b4d00-ef14-40ca-b6b2-f2d78280eb3a', '08adaa4c-5325-49f5-b284-88ef45da24dd', '238. 디스크 통증 12년, 수술 없이', 'https://www.youtube.com/watch?v=3iCAMwUH86k', 15, false, '2025-01-01T00:00:00Z'),
('d0d87071-e8c6-4ebd-89c1-ea8a82882fed', '08adaa4c-5325-49f5-b284-88ef45da24dd', '253. 허리 통증 12년, 수술 없이 살다', 'https://www.youtube.com/watch?v=_PcVZBGxnGI', 16, false, '2025-01-01T00:00:00Z'),
('f25c0eb6-e426-443b-acea-63ff5f99a996', '08adaa4c-5325-49f5-b284-88ef45da24dd', '266. 허리 통증 6개월', 'https://www.youtube.com/watch?v=moYMOh0gMBU', 17, false, '2025-01-01T00:00:00Z'),
('bc6c49cc-2a86-4443-8bd3-452c17a493b3', '08adaa4c-5325-49f5-b284-88ef45da24dd', '269. 몸 돌릴 때 허리 통증', 'https://www.youtube.com/watch?v=7hVPqXdrjW0', 18, false, '2025-01-01T00:00:00Z'),
('352f8a16-2e73-4346-ae02-4b2affce0a3a', '08adaa4c-5325-49f5-b284-88ef45da24dd', '283. 원인 불명 척추 통증, 병원 오진', 'https://www.youtube.com/watch?v=7__yu6WdAX8', 19, false, '2025-01-01T00:00:00Z'),
('db485454-a220-44f4-9d43-106bcc659146', '08adaa4c-5325-49f5-b284-88ef45da24dd', '287. 수술이 필요 없는 경추 디스크', 'https://www.youtube.com/watch?v=Fe5RyYV-tYg', 20, false, '2025-01-01T00:00:00Z'),
('3916f3a8-f827-4ef0-ac10-f984d73c426e', '08adaa4c-5325-49f5-b284-88ef45da24dd', '294. 원인 모르는 허리 통증', 'https://www.youtube.com/watch?v=DpADMqWN8ok', 21, false, '2025-01-01T00:00:00Z'),
('96d3df60-b773-4a16-b62d-665f830624bb', '08adaa4c-5325-49f5-b284-88ef45da24dd', '302. 허리 통증과 무릎 굽힘 원인', 'https://www.youtube.com/watch?v=0dTAyng-rkQ', 22, false, '2025-01-01T00:00:00Z'),
('b12c9231-87ea-4b13-8d3e-7603fe15311c', '08adaa4c-5325-49f5-b284-88ef45da24dd', '308. 20년 허리 통증의 원인', 'https://www.youtube.com/watch?v=r95SjXXzP8w', 23, false, '2025-01-01T00:00:00Z'),
('0e8fd2bd-40e4-4957-abf1-bc0f8e313635', '08adaa4c-5325-49f5-b284-88ef45da24dd', '337. 30년 전 디스크', 'https://www.youtube.com/watch?v=Ks2sEjHly1o', 24, false, '2025-01-01T00:00:00Z'),
('c5472e63-e666-4245-9903-5ed05a64b6d9', '08adaa4c-5325-49f5-b284-88ef45da24dd', '350. 허리 통증 40년, 30분 만에', 'https://www.youtube.com/watch?v=DgnqIxrLkek', 25, false, '2025-01-01T00:00:00Z'),
('5a5f55f9-5cff-4889-8f70-f3b50d4efde3', '08adaa4c-5325-49f5-b284-88ef45da24dd', '369. 11년간 발 일부 마비, 15분 후', 'https://www.youtube.com/watch?v=_u5TL_6Gh-o', 26, false, '2025-01-01T00:00:00Z'),
('c806c3f9-ca30-4963-ba99-85211ec12b08', '08adaa4c-5325-49f5-b284-88ef45da24dd', '373. 16세 척추 후만증, 수술 예정', 'https://www.youtube.com/watch?v=h3hAKNek0MY', 27, false, '2025-01-01T00:00:00Z'),
('ae93d5a9-9962-4abe-bf81-975276f71dd7', '08adaa4c-5325-49f5-b284-88ef45da24dd', '382. 척추 변형 평생 통증', 'https://www.youtube.com/watch?v=pUpuRA_jhWI', 28, false, '2025-01-01T00:00:00Z'),
('7980a006-1fec-4085-b4ad-ba44162e103d', '08adaa4c-5325-49f5-b284-88ef45da24dd', '399. 척추병 수년간, 원인을 찾지 못하다', 'https://www.youtube.com/watch?v=yXBkdDb6ijo', 29, false, '2025-01-01T00:00:00Z'),
('242d84a7-0704-4b73-a1af-4b3ecd54ded8', '08adaa4c-5325-49f5-b284-88ef45da24dd', '400. 천장관절 문제로 인한 척추 통증', 'https://www.youtube.com/watch?v=ojGKa2h1g_c', 30, false, '2025-01-01T00:00:00Z'),
('7b4cd053-8091-46b7-8b17-2d9a8713b94f', '08adaa4c-5325-49f5-b284-88ef45da24dd', '401. 수년간 고질 척추 통증', 'https://www.youtube.com/watch?v=rIc8vXR3Ns0', 31, false, '2025-01-01T00:00:00Z'),
('5762b161-bcaa-4849-8789-cac676e11d02', '5246e85e-f60d-4548-97e2-83f87b905baa', '46. 뇌막염 2년간 두통', 'https://www.youtube.com/watch?v=yx1BRgg1ujc', 1, false, '2025-01-01T00:00:00Z'),
('b845d894-9c21-461c-8f48-8e90b5e17bda', '5246e85e-f60d-4548-97e2-83f87b905baa', '68. 목 디스크 수술 판정, 5번 치료', 'https://www.youtube.com/watch?v=ksBeki21Om4', 2, false, '2025-01-01T00:00:00Z'),
('a2864ee6-e588-486d-9df1-f3cc5e7ba9f4', '5246e85e-f60d-4548-97e2-83f87b905baa', '93. 어지럼증 62세 3~4년', 'https://www.youtube.com/watch?v=3SOUmCBhjzI', 3, false, '2025-01-01T00:00:00Z'),
('09715ed5-fac5-40b6-a0e1-f0b5abe1e66c', '5246e85e-f60d-4548-97e2-83f87b905baa', '96. 두통, 경추 근육 통증', 'https://www.youtube.com/watch?v=e53VN8JlhhM', 4, false, '2025-01-01T00:00:00Z'),
('fcb8bfbe-2947-4d92-b0f9-d03741643d95', '5246e85e-f60d-4548-97e2-83f87b905baa', '154. 파킨슨 6년', 'https://www.youtube.com/watch?v=8gCp4vZj3dw', 5, false, '2025-01-01T00:00:00Z'),
('b6a152c2-b409-4970-b31d-b96ff352518b', '5246e85e-f60d-4548-97e2-83f87b905baa', '197. 6년 반 통증, 런던에서 오다', 'https://www.youtube.com/watch?v=-nMssFBErhc', 6, false, '2025-01-01T00:00:00Z');

insert into videos (id, category_id, title, youtube_url, sort, is_featured, created_at) values
('6d2e65f6-22a5-460b-8eca-65818b5a5b9f', '5246e85e-f60d-4548-97e2-83f87b905baa', '202. 성대를 2년 반 만에 다시 찾다', 'https://www.youtube.com/watch?v=c9Z58j8M0Eo', 7, false, '2025-01-01T00:00:00Z'),
('b1977b11-5e0a-4cd2-80ce-a01c00514f3d', '5246e85e-f60d-4548-97e2-83f87b905baa', '206. 경추 통증 10년, 호흡 부진, 만성 피곤', 'https://www.youtube.com/watch?v=ZU6KntH-s2M', 8, false, '2025-01-01T00:00:00Z'),
('4f00c797-f2cd-4ef9-ab15-53b64e1920aa', '5246e85e-f60d-4548-97e2-83f87b905baa', '211. 알레르기, 비염, 청각장애', 'https://www.youtube.com/watch?v=JT0b8bK_u3E', 9, false, '2025-01-01T00:00:00Z'),
('45f4d7b9-bbc3-49bd-932a-644f37dc95ff', '5246e85e-f60d-4548-97e2-83f87b905baa', '246. 파킨슨, 머리와 팔 떨림', 'https://www.youtube.com/watch?v=IWZK0iRrlXA', 10, false, '2025-01-01T00:00:00Z'),
('68f409ad-4050-4222-8c5b-09b6dd607a0a', '5246e85e-f60d-4548-97e2-83f87b905baa', '278. 경추 통증 원인 분석', 'https://www.youtube.com/watch?v=0OmoPUZIkgQ', 11, false, '2025-01-01T00:00:00Z'),
('cafdba8b-f00a-4761-aecd-950398520fd6', '5246e85e-f60d-4548-97e2-83f87b905baa', '282. 경추 근육 불균형', 'https://www.youtube.com/watch?v=8vJL2nUdQag', 12, false, '2025-01-01T00:00:00Z'),
('f01ef4d8-17e8-42a9-b980-6879f574d452', '5246e85e-f60d-4548-97e2-83f87b905baa', '304. 파킨슨 6년, 손발이 차고 떨림', 'https://www.youtube.com/watch?v=FkbVMT36BFg', 13, false, '2025-01-01T00:00:00Z'),
('98c0b4b7-f2aa-414e-8a3d-0cd49584aad8', '5246e85e-f60d-4548-97e2-83f87b905baa', '305. 10년 어지럼증, 5번 치료', 'https://www.youtube.com/watch?v=bF6NIYapOcg', 14, false, '2025-01-01T00:00:00Z'),
('1ed380fe-f834-4fd9-a5d6-6c24727dfe90', '5246e85e-f60d-4548-97e2-83f87b905baa', '320. 10년 오진, 경추', 'https://www.youtube.com/watch?v=upjqSFNXV4c', 15, false, '2025-01-01T00:00:00Z'),
('34d0b2b5-f0cc-4e46-a802-30756e4fa6a9', '5246e85e-f60d-4548-97e2-83f87b905baa', '324. 파킨슨, 기억력이 좋아지다', 'https://www.youtube.com/watch?v=Tj6MwrhOBU4', 16, false, '2025-01-01T00:00:00Z'),
('9364e4e2-e53b-488b-b178-1e663e6aa622', '5246e85e-f60d-4548-97e2-83f87b905baa', '330. 11세 아이 두통 1년', 'https://www.youtube.com/watch?v=KBuSad8JAh4', 17, false, '2025-01-01T00:00:00Z'),
('7105a3a0-30fd-4bd6-bdcb-45f027576a27', '5246e85e-f60d-4548-97e2-83f87b905baa', '336. 20년 전 탈모', 'https://www.youtube.com/watch?v=bBtU6WpErsU', 18, false, '2025-01-01T00:00:00Z'),
('fc62cf6f-fbdd-423b-9261-78631fcbcce3', '5246e85e-f60d-4548-97e2-83f87b905baa', '368. 목과 허리 디스크 비교', 'https://www.youtube.com/watch?v=dnBhQUAAFU8', 19, false, '2025-01-01T00:00:00Z'),
('57a1e277-3f2e-441d-ad76-3626000ec7de', '80f4785c-3f9e-474d-878c-b160437eaccc', '248. 명절 후유증 어깨 통증, 오십견', 'https://www.youtube.com/watch?v=x5j1G8F9bFk', 1, false, '2025-01-01T00:00:00Z'),
('031472d6-1e0f-4567-9d1b-83f62097fa0d', '80f4785c-3f9e-474d-878c-b160437eaccc', '263. 어깨 관절', 'https://www.youtube.com/watch?v=gTEautJqnQE', 2, false, '2025-01-01T00:00:00Z'),
('926d7a52-eee8-46e7-aa11-8953701b09fa', '80f4785c-3f9e-474d-878c-b160437eaccc', '291. 이상한 원인의 어깨 통증', 'https://www.youtube.com/watch?v=ch4WTIz5PVU', 3, false, '2025-01-01T00:00:00Z'),
('fb0d48df-8621-4bde-a498-81c9ed537e1e', '80f4785c-3f9e-474d-878c-b160437eaccc', '354. 테니스 엘보 스도', 'https://www.youtube.com/watch?v=nOvkctUllr0', 4, false, '2025-01-01T00:00:00Z'),
('83c90754-0b51-48c6-8d28-425db9961caf', '80f4785c-3f9e-474d-878c-b160437eaccc', '357. 골프 엘보', 'https://www.youtube.com/watch?v=B-Bf9z65S-w', 5, false, '2025-01-01T00:00:00Z'),
('84573d32-d8bc-45ce-8492-0e7e5a80bfa6', '80f4785c-3f9e-474d-878c-b160437eaccc', '363. 손바닥, 손목터널 증후군', 'https://www.youtube.com/watch?v=R6Hkr4Uo-y0', 6, false, '2025-01-01T00:00:00Z'),
('e0aa31f0-fe1c-450f-8ddd-653791780353', '80f4785c-3f9e-474d-878c-b160437eaccc', '367. 동결견, 오십견 스도본', 'https://www.youtube.com/watch?v=PdTF0MK421Q', 7, false, '2025-01-01T00:00:00Z'),
('b463b683-8029-46a2-b06a-4ecbf4376e3a', '80f4785c-3f9e-474d-878c-b160437eaccc', '374. 3차 오십견', 'https://www.youtube.com/watch?v=bycrftCUA88', 8, false, '2025-01-01T00:00:00Z'),
('8b26a6c0-03b6-4ba1-86c1-59c2cf43ac3f', 'bb796570-194f-4c29-b412-67bb6f71367f', '30. 천식, 기관지염, 만성 피곤 40년', 'https://www.youtube.com/watch?v=XuL0hoZqUKo', 1, false, '2025-01-01T00:00:00Z'),
('ebf7c862-7d55-4ceb-bc3c-cbc65cf8dc93', 'bb796570-194f-4c29-b412-67bb6f71367f', '35. 심장 수술 판정, 3번 치료 후', 'https://www.youtube.com/watch?v=TC3ol8by_DA', 2, false, '2025-01-01T00:00:00Z'),
('cf0ff8aa-aaa4-4684-8fea-e50eae41cd33', 'bb796570-194f-4c29-b412-67bb6f71367f', '36. 복부 수술 후 설사, 통증 8년', 'https://www.youtube.com/watch?v=3vvX_x6vbk4', 3, false, '2025-01-01T00:00:00Z'),
('dc62d2f9-d997-420d-813a-3fc7d1cf2cd8', 'bb796570-194f-4c29-b412-67bb6f71367f', '62. 천식 50년, 8개월 후', 'https://www.youtube.com/watch?v=ACoMpUDN-d0', 4, false, '2025-01-01T00:00:00Z'),
('8e86bc56-a8d0-4791-9490-2e9052ccd1bd', 'bb796570-194f-4c29-b412-67bb6f71367f', '82. 심장부전증과 천식, 기침 30년', 'https://www.youtube.com/watch?v=_ReMKl09a7c', 5, false, '2025-01-01T00:00:00Z'),
('b1c9bee6-8fbc-4134-879d-fb8f814c1e7c', 'bb796570-194f-4c29-b412-67bb6f71367f', '97. 가슴앓이, 방광염', 'https://www.youtube.com/watch?v=bu_7DTbyds8', 6, false, '2025-01-01T00:00:00Z'),
('d80d3177-825d-4900-af52-d34716939f08', 'bb796570-194f-4c29-b412-67bb6f71367f', '167. 오른쪽 고관절과 옆구리 압박감', 'https://www.youtube.com/watch?v=3w3e8PjBMJ0', 7, false, '2025-01-01T00:00:00Z'),
('fd90fbba-6718-4175-8e8c-45da83e2abcc', 'bb796570-194f-4c29-b412-67bb6f71367f', '169. 오십견, 어깨 관절염', 'https://www.youtube.com/watch?v=zy_MunI-CH8', 8, false, '2025-01-01T00:00:00Z'),
('8cc9ab4b-529f-4555-83b6-d6621450f0db', 'bb796570-194f-4c29-b412-67bb6f71367f', '179. 간경화증 원인 스본, 스도', 'https://www.youtube.com/watch?v=2VOD2t_Z-4Q', 9, false, '2025-01-01T00:00:00Z'),
('eea52e5e-754b-4c3b-8067-98d2bafacebf', 'bb796570-194f-4c29-b412-67bb6f71367f', '191. 내장 신경질환, 두통, 현기증', 'https://www.youtube.com/watch?v=8rF9X5C7vc4', 10, false, '2025-01-01T00:00:00Z'),
('3caaf6a2-23cd-45d2-ba5d-eb6ea814f205', 'bb796570-194f-4c29-b412-67bb6f71367f', '201. 당뇨병 12년, 4번 스본, 스도', 'https://www.youtube.com/watch?v=P3vQUjIB0YY', 11, false, '2025-01-01T00:00:00Z'),
('ac75df9d-16cc-4a3e-9046-f01a358170c4', 'bb796570-194f-4c29-b412-67bb6f71367f', '279. 간경화증, 간이식 수술 없이', 'https://www.youtube.com/watch?v=0p7tanS8HzU', 12, false, '2025-01-01T00:00:00Z'),
('4eb946b5-3813-4c7f-a0a5-cfb2b9f6437d', 'bb796570-194f-4c29-b412-67bb6f71367f', '293. 심장부전증, 흉곽 수술', 'https://www.youtube.com/watch?v=GV6MxfckKSU', 13, false, '2025-01-01T00:00:00Z'),
('1ea4ff18-a5ff-4f64-910e-6ae627df13ab', 'bb796570-194f-4c29-b412-67bb6f71367f', '349. 문신이 신경계에 혼란', 'https://www.youtube.com/watch?v=ImbsLmXQhEk', 14, false, '2025-01-01T00:00:00Z'),
('184ede2d-d6d0-4d8b-8029-4363ad4085bc', 'bb796570-194f-4c29-b412-67bb6f71367f', '403. 심장 부정맥', 'https://www.youtube.com/watch?v=HpxrjGYrNX8', 15, false, '2025-01-01T00:00:00Z'),
('0f0532ca-3df2-4726-88cd-437fb3563ce3', 'bb796570-194f-4c29-b412-67bb6f71367f', '430. 역류성 식도염, 폐 감기 염증', 'https://www.youtube.com/watch?v=2uYJEV2kHX0', 16, false, '2025-01-01T00:00:00Z'),
('34e8778e-5835-45db-9d95-6c51d278cf14', 'bb796570-194f-4c29-b412-67bb6f71367f', '431. 콧물 감기가 폐 감기로', 'https://www.youtube.com/watch?v=d4GUT4PRu7I', 17, false, '2025-01-01T00:00:00Z'),
('3a5b6550-4ea8-4559-bef5-3bbcab67ecd3', 'bb796570-194f-4c29-b412-67bb6f71367f', '433. 겨울 감기의 방어벽', 'https://www.youtube.com/watch?v=0n6MI8kYaxk', 18, false, '2025-01-01T00:00:00Z'),
('0a3822ad-9eb6-4847-8cfd-55e6badecead', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '34. 온몸, 관절, 근육 통증, 피곤증', 'https://www.youtube.com/watch?v=2-SN6znaSi0', 1, false, '2025-01-01T00:00:00Z'),
('566a8ef0-9f7c-4829-954b-23fd9ab1a208', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '43. 만성 피곤, 배와 발 근육 통증', 'https://www.youtube.com/watch?v=rATnSDEVSLQ', 2, false, '2025-01-01T00:00:00Z'),
('2f01e113-0c57-41e2-bfba-8cb49bc9481c', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '59. 다발성경화증 30년', 'https://www.youtube.com/watch?v=dV4kKtAGYMY', 3, false, '2025-01-01T00:00:00Z'),
('fb5f30f0-bb29-48a6-aaf2-790692083a31', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '66. 다발성경화증 20년, 42세', 'https://www.youtube.com/watch?v=PisPScOfcQE', 4, false, '2025-01-01T00:00:00Z'),
('05fdd838-0452-4010-aa43-6600efabc87d', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '69. 다발성경화증 6년, 28세', 'https://www.youtube.com/watch?v=4sD5zODZYEI', 5, false, '2025-01-01T00:00:00Z'),
('31e774c9-1c79-4d0c-9e2c-8200b1c2b90a', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '78. 다발성경화증, 59번과 동일 인물', 'https://www.youtube.com/watch?v=Gj14O5REbz4', 6, false, '2025-01-01T00:00:00Z'),
('a91b1236-082e-4b00-9c3f-13c71b02e76c', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '84. 섬유근육통 30년, 3번 스본, 스도', 'https://www.youtube.com/watch?v=A3YCELRBLm0', 7, false, '2025-01-01T00:00:00Z'),
('d376b476-2808-44ce-9a15-28f342ae89f9', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '85. 다발성경화증 설명', 'https://www.youtube.com/watch?v=Mmv7ZNshM-k', 8, false, '2025-01-01T00:00:00Z'),
('f2fb2aae-c870-4c73-b25f-b52f8aab526f', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '86. 다발성경화증은 신경질환이 아니다', 'https://www.youtube.com/watch?v=6loy-4Y7jg4', 9, false, '2025-01-01T00:00:00Z'),
('c45b3417-3d7b-40bc-901f-48ed7004e2f7', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '88. 섬유근육통 16년', 'https://www.youtube.com/watch?v=YmieYPuV8GY', 10, false, '2025-01-01T00:00:00Z'),
('bd52ddda-f718-4072-bd92-262a94437836', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '95. 섬유근육통 20년, 한 번 치료 후', 'https://www.youtube.com/watch?v=ZQ2GQ_6RsmA', 11, false, '2025-01-01T00:00:00Z');

insert into videos (id, category_id, title, youtube_url, sort, is_featured, created_at) values
('3bc96c6a-8a9c-49f3-8efc-81137a5d8b72', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '101. 섬유근육통 5년, 만성 피곤', 'https://www.youtube.com/watch?v=JV29vt8NfyE', 12, false, '2025-01-01T00:00:00Z'),
('7a980d55-3be1-49ea-bfc0-025b167ea874', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '115. KSNS 무의식 신경 질환 4~5년', 'https://www.youtube.com/watch?v=2MSOHScoRTg', 13, false, '2025-01-01T00:00:00Z'),
('e66b0fc1-258d-4b85-8afd-729e02561186', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '116. 섬유근육통 10년', 'https://www.youtube.com/watch?v=PGrbz7V1J88', 14, false, '2025-01-01T00:00:00Z'),
('bcb84e6b-85dd-4fd8-bd17-98ae99ca1fad', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '117. 10년 동안 근육 강직', 'https://www.youtube.com/watch?v=DQ8Eo6BT1fw', 15, false, '2025-01-01T00:00:00Z'),
('276d4e90-fb5b-4135-a3d7-19d75932bab0', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '120. 다발성경화증 18년, 지팡이 없어지다', 'https://www.youtube.com/watch?v=NwJNqCr0Rqo', 16, false, '2025-01-01T00:00:00Z'),
('55a22d06-fa75-4b86-8225-131528596b9e', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '122. 섬유근육통 13년', 'https://www.youtube.com/watch?v=_kp4E73w3BY', 17, false, '2025-01-01T00:00:00Z'),
('18c89ed7-ad73-47cc-bdca-ba780eb5d4b0', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '128. 출산 때 산소 부족으로 인한 신경질환', 'https://www.youtube.com/watch?v=mw9NFUjCmUo', 18, false, '2025-01-01T00:00:00Z'),
('99a8fd92-9865-4d53-81bd-48750b20ae31', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '170. 배 근육 상처로 인한 다발성경화증', 'https://www.youtube.com/watch?v=xgEtkFNzn8Y', 19, false, '2025-01-01T00:00:00Z'),
('3ccba1ab-ba72-4dc5-a1ea-36728a2c7b59', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '178. 대상포진 원인과 스본, 스도', 'https://www.youtube.com/watch?v=lHcTHVDuweM', 20, false, '2025-01-01T00:00:00Z'),
('aebe2f5e-50a8-4125-a4b7-757c26730614', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '183. 섬유근육통 7년, 30분 걸으면 통증', 'https://www.youtube.com/watch?v=WDjC0lxaBH8', 21, false, '2025-01-01T00:00:00Z'),
('5d0ad010-1b88-468b-adb6-44c96b1c3d8a', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '192. 다발성경화, 섬유근육, 불명확 통증', 'https://www.youtube.com/watch?v=kY3U16oIuxI', 22, false, '2025-01-01T00:00:00Z'),
('24b55995-2cd9-487b-90a3-0c35294e61c5', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '207. 오진 다발성경화증 4년', 'https://www.youtube.com/watch?v=9a_ztcQN8VA', 23, false, '2025-01-01T00:00:00Z'),
('5af509a7-beb6-4c89-8967-f4dad48c83da', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '222. 다발성경화증 3~4년', 'https://www.youtube.com/watch?v=0Gm6MtZ41EM', 24, false, '2025-01-01T00:00:00Z'),
('554dfa52-e6fc-4d41-8e17-100a323a8182', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '258. 여러 신경질환 통증', 'https://www.youtube.com/watch?v=bxzB3mZNYcc', 25, false, '2025-01-01T00:00:00Z'),
('5d8df48f-73cf-4dea-b9ea-dc006d1cbbcc', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '288. 24세 다발성경화증 오진', 'https://www.youtube.com/watch?v=5NtBGj-ZShA', 26, false, '2025-01-01T00:00:00Z'),
('142646d6-3c37-47a4-b813-1fe7c42da294', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '296. 18년 오진 고통', 'https://www.youtube.com/watch?v=yis6Wm6E12E', 27, false, '2025-01-01T00:00:00Z'),
('96414982-9037-467b-af65-4172718a4861', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '297. 다발성경화증, 허리 통증, 무릎 굽힘', 'https://www.youtube.com/watch?v=LtxPprxF2Sk', 28, false, '2025-01-01T00:00:00Z'),
('e9ca2463-06f4-42f5-b497-c32d24eb7e2a', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '311. 다발성경화증 7년, 3번 후 90%', 'https://www.youtube.com/watch?v=zgYsdUQIafQ', 29, false, '2025-01-01T00:00:00Z'),
('8924a701-de5c-4dec-85fb-4feb8bdaa377', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '340. 섬유근육통 오진', 'https://www.youtube.com/watch?v=6-pPhrfnohM', 30, false, '2025-01-01T00:00:00Z'),
('97c3df72-5d87-4a21-bbbe-b3e3eb338c80', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '391. 11세, 원인 모를 신경 혼란', 'https://www.youtube.com/watch?v=f47UnFaZQgA', 31, false, '2025-01-01T00:00:00Z'),
('0e8e6c74-9307-4354-9f13-9468c37ce4d6', '1a07b7fb-c845-4a90-968b-d608e5dc889b', '412. 뾰족구두의 위험', 'https://www.youtube.com/watch?v=x0-Lq-H3A1w', 32, false, '2025-01-01T00:00:00Z'),
('48a6a238-f4ce-49e4-a023-f57b1d3a880c', 'ca26d6f2-92ae-42b6-b122-ea1e827424f3', '109. 스본은 진실과 거짓을 분별하는 자연법칙', 'https://www.youtube.com/watch?v=tBl6YAIiEDw', 1, true, '2025-01-01T00:00:00Z'),
('5e0f50ed-cb9d-4576-9d2f-4d0b38f52182', 'ca26d6f2-92ae-42b6-b122-ea1e827424f3', '144. 허리 통증 7년, 2번 스본, 스도', 'https://www.youtube.com/watch?v=g3qpMlFQZYc', 2, false, '2025-01-01T00:00:00Z'),
('e5f3c857-324f-4ee5-a8ae-0e0fc7dd0d1e', 'ca26d6f2-92ae-42b6-b122-ea1e827424f3', '147. 스본의 한계점과 전체적 스본의 중요성', 'https://www.youtube.com/watch?v=TFMHykR-E94', 3, false, '2025-01-01T00:00:00Z'),
('97c571c6-7d79-46f7-be4e-9169926d9a70', 'ca26d6f2-92ae-42b6-b122-ea1e827424f3', '213. 새로운 방법의 스본, 스도', 'https://www.youtube.com/watch?v=nmYvsgBwCGo', 4, false, '2025-01-01T00:00:00Z'),
('a0c64b04-94d0-42ef-8993-f7516f38cd72', '18878ced-195d-4947-b479-f153f2e2359a', '74. 무리한 운동 특별뉴스', 'https://www.youtube.com/watch?v=pEy5TE1TUXs', 1, false, '2025-01-01T00:00:00Z'),
('63818265-7f79-4b9e-8044-960ec6d5f817', '18878ced-195d-4947-b479-f153f2e2359a', '103-1. 발목 운동 (발바닥, 무릎, 고관절, 허리)', 'https://www.youtube.com/watch?v=DK7zy7rh5mQ', 2, false, '2025-01-01T00:00:00Z'),
('3fc19ea9-b0f2-4934-b5b3-bc84bd06fd04', '18878ced-195d-4947-b479-f153f2e2359a', '103-2. 발목 운동 (발바닥, 무릎, 고관절, 허리)', 'https://www.youtube.com/watch?v=rnud8mAdgjY', 3, false, '2025-01-01T00:00:00Z'),
('a1503f52-2a17-402f-9cf8-132f2ef5ba94', '18878ced-195d-4947-b479-f153f2e2359a', '157. 방광염, 식도염, 변비와 허리 압박감', 'https://www.youtube.com/watch?v=mNYyZbW3sZs', 4, false, '2025-01-01T00:00:00Z'),
('658b2c37-dd1e-4623-9ef6-65c3a5973d80', '18878ced-195d-4947-b479-f153f2e2359a', '254. 무릎 관절염 3년', 'https://www.youtube.com/watch?v=5ZaacmEr2e8', 5, false, '2025-01-01T00:00:00Z'),
('560431c8-1b6f-46cd-9261-f604469c8237', '18878ced-195d-4947-b479-f153f2e2359a', '338. 잠들기 전과 깨어나서 하는 빠른 운동', 'https://www.youtube.com/watch?v=GD8T-xHH4nI', 6, false, '2025-01-01T00:00:00Z'),
('534a6ba3-d5e3-4dda-be05-73f4dcdd37fd', '18878ced-195d-4947-b479-f153f2e2359a', '436. 겨울감기 방역과 치유 과정', 'https://www.youtube.com/watch?v=xMz8sTxvYuM', 7, false, '2025-01-01T00:00:00Z');

insert into columns (id, title, summary, body, cover_url, images, author, published_at, is_published) values
('23a480e0-b305-4526-9f24-3a0fe4db00ec', '발과 발가락의 중요성, 인간 회복의 시작점', '로봇이 아직 따라오지 못하는 인간 발가락의 섬세한 감각과 신경 조절, 그리고 발 건강이 중요한 이유.', '최근 중국 베이징에서 열린 하프 마라톤 대회에는 1만5천 명의 사람과 함께 21대의 휴머노이드 로봇이 출전했습니다. 로봇 기술은 스포츠와 일상을 넘나들며 빠르게 발전하고 있습니다.

그러나 아무리 첨단 기술이 발달하더라도 로봇이 아직 넘지 못한 본질적 한계가 있습니다. 바로 섬세한 감각과 신경 조절 능력입니다. 인간처럼 유리창을 닦을 수 있는 섬세한 조절력은 아직 구현되지 못했습니다.

## 인간 신체의 정교함

인간의 발바닥에는 약 20만 개에 달하는 신경 말단이 분포되어 있습니다. 이처럼 밀집된 감각 센서는 우리 몸 전체의 균형과 반응 속도를 조절하며, 실시간으로 뇌와 연결되어 움직임을 조율합니다.

김세연 교수의 자연의학 이론 ''KSNS 12법칙'' 중 제4법칙에 따르면, 손가락과 발가락의 신경세포는 근육의 힘과 속도를 결정짓는 열쇠입니다. 우리가 얼음 위를 걸을 때 발가락은 감지된 위험 신호에 따라 즉시 반응을 조정해 속도를 늦추고, 근육의 긴장을 풀어 넘어짐을 막습니다.

## 왜 지금 발의 건강이 중요한가

발은 단순한 이동 수단이 아닙니다. 발가락은 몸 전체의 균형 감각, 근육 조절, 신경 전달의 핵심 시작점입니다. 건강한 발은 무릎, 허리, 어깨, 목까지 영향을 줍니다. 반대로 발의 균형이 무너지면 근골격계의 연쇄적인 붕괴가 시작됩니다.

KSS 스본스도는 발가락과 하체의 감각 신경을 자극하고 근육을 다시 훈련시켜 전신 건강을 회복하도록 설계된 자연의학 기반 프로그램입니다. 약도, 주사도 필요 없습니다. 창조주께서 주신 자가치유 능력을 다시 깨워 주는 것이 핵심입니다.

## 건강한 발, 회복의 출발점

로봇이 아무리 진화해도 발가락 하나의 섬세한 감각을 완전히 구현하지 못합니다. 지금, 발가락 하나에서 시작되는 회복을 경험해 보십시오.', '/images/site/practice-feet.jpg', '{}'::text[], 'KSS 뉴욕스본스도연구원장 문필 (건강관리사, 바른체형건강지도사, 노후생활전문가)', '2025-11-01', true),
('66581730-54ae-43e8-808e-72c1e31e9d21', '걷기와 스본스도(KSNS): 건강한 삶을 위한 새로운 접근', '누구나 아는 걷기의 효과와, 몸의 균형을 바로잡아 스스로 치유하도록 돕는 스본스도를 함께 소개합니다.', '## 걷기의 놀라운 효과

걷기가 건강에 좋다는 것은 누구나 아는 사실입니다. 걷기는 600개 이상의 근육과 200여 개의 뼈를 동시에 움직여 뼈마디 기능을 향상시키고 혈압을 낮추는 데 도움을 줍니다. 또한 뇌 노화를 막고 혈당과 중성지방 수치를 낮춰 주며, 체중 감량과 우울증 예방에도 효과적입니다.

[사진1]

## 새로운 대안, 스본스도(KSNS)

서울 출생의 독일 거주 김세연 교수가 발견한 스본스도는 몸의 전체적인 균형과 무의식 신경의 활성화를 중요시합니다. 지압이나 간단한 도구를 사용하여 몸의 무너진 균형을 바로잡아 스스로 치유하도록 돕는 방법으로, 특히 발바닥, 그중에서도 발가락에 퍼져 있는 신경의 활성화를 강조합니다.

공학을 전공한 김세연 교수는 인체를 공학적 기계 구조와 신경망의 네트워크로 보고, 뼈와 관절의 수평과 수직을 유지하면서 몸의 무게 중심이 늘 몸 안에 있어야 한다고 설명합니다. 스본스도는 몸의 기초를 발, 그중에서도 엄지발가락으로 보고, 양쪽 발바닥과 발가락이 좌우 균형과 앞뒤 수직을 이루게 하면서 뼈와 근육을 조절하는 무의식 신경점을 눌러 관리합니다.

스본스도의 큰 장점은 손과 눈의 감각으로 불균형점을 찾아내기 때문에 고가의 장비와 검사가 필요하지 않다는 점입니다.

## 경험자들의 후기

60대 김인X 님은 "스본스도를 받을 때엔 아픈 통증과 시원함이 교차되면서 붓기도 빠지고 혈관이 뚫리는 듯한 느낌이었다"고 말했습니다. 84세의 조문X 님은 "5번 치료 후부터 지팡이를 던졌고, 한 달 이상 진통제를 복용하지 않고 지내고 있다"고 밝혔습니다.

## 맺으며

걷기는 누구나 쉽게 시작할 수 있는 건강 관리 방법이며, 스본스도는 몸의 균형을 바로잡아 스스로 치유하도록 돕는 새로운 대안입니다. 걷기와 스본스도를 함께한다면 더욱 건강하고 활기찬 삶을 누릴 수 있을 것입니다.', '/images/columns/column-walking.jpg', array['/images/site/practice-class.jpg']::text[], 'KSS 뉴욕스본스도연구원장 문필 (건강관리사, 바른체형건강지도사, 노후생활전문가)', '2025-10-01', true),
('ad7dc8f8-5f90-4129-9f3d-8ee05c46225e', '0.3초의 반사를 이용한 진단과 치유 ''스본스도''', '생각보다 몸이 먼저 움직이는 0.3초의 무의식 반사, 그리고 그것을 시험하는 스본과 되살리는 스도.', '어느 날 목공 작업을 하고 있던 지인이 갑자기 외마디 소리와 함께 손을 힘차게 뿌리치는 동작과 동시에 손등에 통증을 느꼈습니다. 왼손에 끼고 있던 장갑이 목공 장비의 날카로운 톱날에 낚아채여 빨려 들어가는 찰나, 자기도 모르게 왼손을 힘차게 뿌리치며 톱날에서 벗어났습니다.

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

우리 몸 안에는 외부 위험으로부터 우리를 보호하는 빠른 수호신경계 KSNS가 있지만, 현대 문명은 이 소중한 시스템을 잠들게 하고 있습니다. 증상이 나타나기 전 0.3초의 반사를 스본하여 문제의 싹을 미리 발견하고 스도함으로써 자신과 가족의 건강을 미리 지켜 나가시길 바랍니다.', '/images/columns/column-03s.jpg', array['/images/site/practice-sdo.jpg']::text[], 'KSS 뉴욕스본스도연구원장 문필 (건강관리사, 바른체형건강지도사, 노후생활전문가)', '2025-09-01', true);

insert into albums (id, title, description, event_date, cover_url, sort, is_published) values
('33aa85fa-2f5a-4185-b03e-0f051fceb0fb', 'KSS 뉴욕스본스도 중급반 1기와 초급반 3기 수료식', '', '2025-09-01', '/images/gallery/album2-07.jpg', 1, true),
('42b4939a-8e87-4e9d-adbf-f1a867a78f7c', 'KSS 뉴욕 초급반 1기', '', '2025-06-01', '/images/gallery/album1-07.jpg', 2, true);

insert into album_items (id, album_id, image_url, youtube_url, caption, sort) values
('a18a1813-1708-437e-8f02-52cf867c6724', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-01.jpg', null, '', 1),
('184f7d9c-3c26-4661-bed4-6c4bc25ca4a3', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-02.jpg', null, '', 2),
('35592341-f965-4768-b606-d3cf1a4ace2d', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-03.jpg', null, '', 3),
('4e36a324-54a7-442b-b646-156e126457e1', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-04.jpg', null, '', 4),
('1487b7e1-6b2a-4568-b965-dd198bfffcb7', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-05.jpg', null, '', 5),
('a9f97880-73a1-4388-847d-457d2d856a9f', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-06.jpg', null, '', 6),
('02765b8e-4789-4780-bd6d-976363c1497e', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-07.jpg', null, '', 7),
('faceb329-8bc4-4666-88ea-f9167ab85e6c', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-08.jpg', null, '', 8),
('48afd825-d477-4f9d-bbb3-002ed32819ba', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-09.jpg', null, '', 9),
('c0b8cd8f-efb3-42e2-82a4-712caa318b11', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-10.jpg', null, '', 10),
('67ded663-a32b-4f1f-bc1d-623d5cb1fb45', '33aa85fa-2f5a-4185-b03e-0f051fceb0fb', '/images/gallery/album2-11.jpg', null, '', 11),
('438ce9f5-631e-426d-acfb-4801f29c076f', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-01.jpg', null, '', 1),
('c2876d6b-6a8c-444a-a290-9637e209bf83', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-02.jpg', null, '', 2),
('3cd01365-710b-4b22-bf7c-e4c410297841', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-03.jpg', null, '', 3),
('6c523a63-56f2-40b3-ab91-0970588cd155', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-04.jpg', null, '', 4),
('28fe37fb-55ee-4732-a63d-bee54352f6b0', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-05.jpg', null, '', 5),
('9d4a75cb-b2a3-496d-8c8b-5a6156e39680', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-06.jpg', null, '', 6),
('99210bfb-c7c3-4463-b9a8-1c8d211599f6', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-07.jpg', null, '', 7),
('d7b23349-f21e-4b6c-9b6d-7da0f333b732', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-08.jpg', null, '', 8),
('3fba0b10-2365-4454-8eb9-b99cbbc5d15a', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-09.jpg', null, '', 9),
('0de1c09a-02fe-4b8d-96a2-645d3ee09994', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-10.jpg', null, '', 10),
('c88d6aaa-509e-4304-b886-dc674840be66', '42b4939a-8e87-4e9d-adbf-f1a867a78f7c', '/images/gallery/album1-11.jpg', null, '', 11);

commit;
