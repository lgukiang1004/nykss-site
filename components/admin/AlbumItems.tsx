"use client";
import { useActionState, useRef } from "react";
import type { AdminState } from "@/lib/admin/actions";

export function AlbumUpload({ action }: { action: (s: AdminState, f: FormData) => Promise<AdminState> }) {
  const [state, run, pending] = useActionState(action, {});
  const ref = useRef<HTMLFormElement>(null);
  return (
    <form ref={ref} action={async (f) => { await run(f); ref.current?.reset(); }} className="admin-form" style={{ marginTop: 16 }}>
      {state.error ? <div className="err-box">{state.error}</div> : null}
      {state.ok ? <div className="ok-box" style={{ padding: 14 }}>{state.ok}</div> : null}
      <div className="field">
        <label htmlFor="photos">사진 올리기 (여러 장 한 번에)</label>
        <span className="hint">휴대폰에서는 사진첩에서 여러 장을 고를 수 있습니다. 사진이 많으면 시간이 조금 걸립니다.</span>
        <input id="photos" name="photos" type="file" accept="image/*" multiple className="input" />
      </div>
      <div className="field">
        <label htmlFor="yt">또는 유튜브 영상 주소</label>
        <input id="yt" name="youtube_url" className="input" placeholder="https://www.youtube.com/watch?v=..." />
        <input name="caption" className="input" placeholder="영상 설명 (선택)" aria-label="영상 설명" />
      </div>
      <button className="btn" disabled={pending}>{pending ? "올리는 중..." : "앨범에 더하기"}</button>
    </form>
  );
}
