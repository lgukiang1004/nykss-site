-- 관리자 지정하기
-- 1) Supabase > Authentication > Users > "Add user" 로 이메일과 비밀번호를 만든 뒤 (Auto Confirm 체크)
-- 2) 아래 이메일을 그 이메일로 바꾸고 Run 하세요. 관리자를 더 늘릴 때도 똑같이 하면 됩니다.
insert into admins (user_id)
select id from auth.users where email = '관리자이메일@example.com'
on conflict do nothing;

-- 확인: 아래 결과에 이메일이 보이면 성공
select u.email from admins a join auth.users u on u.id = a.user_id;
