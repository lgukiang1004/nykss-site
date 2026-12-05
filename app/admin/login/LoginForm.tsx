"use client";
import { useActionState } from "react";
import { signIn } from "@/lib/admin/actions";

export function LoginForm() {
  const [state, run, pending] = useActionState(signIn, {});
  return (
    <form action={run} className="form">
      {state.error ? <div className="err-box" role="alert">{state.error}</div> : null}
      <div className="field"><label htmlFor="email">이메일</label><input id="email" name="email" type="email" className="input" required autoComplete="username" /></div>
      <div className="field"><label htmlFor="password">비밀번호</label><input id="password" name="password" type="password" className="input" required autoComplete="current-password" /></div>
      <button className="btn btn-block" disabled={pending}>{pending ? "확인 중..." : "로그인"}</button>
    </form>
  );
}
