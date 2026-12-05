"use client";
import { useActionState } from "react";
import type { FormState } from "@/lib/actions";

type Action = (s: FormState, f: FormData) => Promise<FormState>;

export function ActionForm({ action, submitLabel, children, doneLink }: { action: Action; submitLabel: string; children: React.ReactNode; doneLink?: React.ReactNode }) {
  const [state, run, pending] = useActionState(action, {});
  if (state.ok) {
    return (
      <div className="ok-box" role="status">
        <p style={{ fontWeight: 700, fontSize: "1.25rem" }}>접수되었습니다</p>
        <p style={{ marginTop: 8 }}>{state.message}</p>
        {doneLink ? <div style={{ marginTop: 18 }}>{doneLink}</div> : null}
      </div>
    );
  }
  return (
    <form action={run} className="form" noValidate={false}>
      {state.error ? <div className="err-box" role="alert">{state.error}</div> : null}
      {children}
      <div className="hp" aria-hidden="true"><label>웹사이트<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn btn-orange btn-block" type="submit" disabled={pending} style={{ minHeight: 64, fontSize: "1.25rem" }}>
        {pending ? "보내는 중입니다..." : submitLabel}
      </button>
    </form>
  );
}

export function Field({ label, name, type = "text", required, hint, placeholder, defaultValue, autoComplete, inputMode }: {
  label: string; name: string; type?: string; required?: boolean; hint?: string; placeholder?: string; defaultValue?: string; autoComplete?: string; inputMode?: "tel" | "email" | "text";
}) {
  const id = "f-" + name;
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required ? <span className="req" aria-hidden="true">*</span> : null}</label>
      {hint ? <span className="hint" id={id + "-hint"}>{hint}</span> : null}
      {type === "textarea" ? (
        <textarea id={id} name={name} className="textarea" required={required} placeholder={placeholder} defaultValue={defaultValue} aria-describedby={hint ? id + "-hint" : undefined} />
      ) : (
        <input id={id} name={name} type={type} className="input" required={required} placeholder={placeholder} defaultValue={defaultValue} autoComplete={autoComplete} inputMode={inputMode} aria-describedby={hint ? id + "-hint" : undefined} />
      )}
    </div>
  );
}
