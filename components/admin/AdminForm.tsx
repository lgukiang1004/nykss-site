"use client";
import { useActionState, useState } from "react";
import type { AdminState } from "@/lib/admin/actions";
import type { Field } from "@/lib/admin/resources";
import { youtubeId, ytThumb } from "@/lib/youtube";

type Opt = { id: string; label: string };

export function AdminForm({ action, fields, values, relOptions, saved }: {
  action: (s: AdminState, f: FormData) => Promise<AdminState>;
  fields: Field[];
  values: Record<string, unknown>;
  relOptions: Record<string, Opt[]>;
  saved?: boolean;
}) {
  const [state, run, pending] = useActionState(action, saved ? { ok: "저장했습니다." } : {});
  return (
    <form action={run} className="admin-form">
      {state.error ? <div className="err-box" role="alert">{state.error}</div> : null}
      {state.ok ? <div className="ok-box" role="status" style={{ padding: 14 }}>{state.ok}</div> : null}
      {fields.map((f) => <FieldInput key={f.name} f={f} value={values[f.name] ?? f.default} options={relOptions[f.name]} />)}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", position: "sticky", bottom: 0, background: "var(--color-card)", padding: "12px 0" }}>
        <button className="btn" disabled={pending} style={{ minWidth: 180 }}>{pending ? "저장하는 중..." : "저장하기"}</button>
      </div>
    </form>
  );
}

function FieldInput({ f, value, options }: { f: Field; value: unknown; options?: Opt[] }) {
  const id = "a-" + f.name;
  const label = <label htmlFor={id}>{f.label}{f.required ? <span className="req">*</span> : null}</label>;
  const hint = f.hint ? <span className="hint">{f.hint}</span> : null;
  const s = value === null || value === undefined ? "" : String(value);
  switch (f.type) {
    case "readonly": {
      let v = s;
      if (f.name === "created_at" && s) v = new Date(s).toLocaleString("ko-KR", { timeZone: "America/New_York" });
      if (f.name === "phone" && s) return <div className="field"><span className="legend">{f.label}</span><a className="readonly" href={`tel:${s.replace(/[^\d+]/g, "")}`} style={{ color: "var(--color-green)", fontWeight: 700 }}>{s} (눌러서 전화)</a></div>;
      return <div className="field"><span className="legend">{f.label}</span><div className="readonly">{v || "-"}</div></div>;
    }
    case "bool":
      return <label className="check"><input type="checkbox" name={f.name} defaultChecked={Boolean(value)} />{f.label}</label>;
    case "textarea":
      return <div className="field">{label}{hint}<textarea id={id} name={f.name} className="textarea" defaultValue={s} style={{ minHeight: 110 }} /></div>;
    case "longtext":
      return <div className="field">{label}{hint}<textarea id={id} name={f.name} className="textarea" defaultValue={s} style={{ minHeight: 360 }} /></div>;
    case "number":
      return <div className="field">{label}{hint}<input id={id} name={f.name} type="number" step="any" className="input" defaultValue={s} style={{ maxWidth: 240 }} /></div>;
    case "date":
      return <div className="field">{label}{hint}<input id={id} name={f.name} type="date" className="input" defaultValue={s.slice(0, 10)} style={{ maxWidth: 260 }} /></div>;
    case "select":
      return <div className="field">{label}{hint}<select id={id} name={f.name} className="select" defaultValue={s || f.options?.[0]}>{f.options?.map((o) => <option key={o}>{o}</option>)}</select></div>;
    case "relation":
      return <div className="field">{label}{hint}<select id={id} name={f.name} className="select" defaultValue={s} required={f.required}><option value="">선택하세요</option>{options?.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select></div>;
    case "youtube":
      return <YouTubeField f={f} id={id} initial={s} />;
    case "image":
      return <ImageField f={f} id={id} initial={s} />;
    case "images":
      return <ImagesField f={f} id={id} initial={Array.isArray(value) ? (value as string[]) : []} />;
    default:
      return <div className="field">{label}{hint}<input id={id} name={f.name} className="input" defaultValue={s} required={f.required} /></div>;
  }
}

function YouTubeField({ f, id, initial }: { f: Field; id: string; initial: string }) {
  const [v, setV] = useState(initial);
  const yid = youtubeId(v);
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}{f.required ? <span className="req">*</span> : null}</label>
      {f.hint ? <span className="hint">{f.hint}</span> : null}
      <input id={id} name={f.name} className="input" value={v} onChange={(e) => setV(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
      {v && !yid ? <span className="hint" style={{ color: "var(--color-red)" }}>유튜브 주소를 알아보지 못했습니다. 주소를 다시 확인해 주세요.</span> : null}
      {yid ? <img src={ytThumb(yid)} alt="영상 미리보기" style={{ width: 240, borderRadius: 8 }} /> : null}
    </div>
  );
}

function ImageField({ f, id, initial }: { f: Field; id: string; initial: string }) {
  const [preview, setPreview] = useState<string | null>(null);
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}</label>
      {f.hint ? <span className="hint">{f.hint}</span> : null}
      {(preview || initial) ? <img src={preview || initial} alt="" style={{ maxWidth: 280, borderRadius: 10, border: "1px solid var(--color-rule)" }} /> : null}
      <input type="hidden" name={f.name} value={initial} />
      <input id={id} name={f.name + "__file"} type="file" accept="image/*" className="input" onChange={(e) => { const file = e.target.files?.[0]; setPreview(file ? URL.createObjectURL(file) : null); }} />
      {initial ? <label className="check" style={{ fontWeight: 500 }}><input type="checkbox" name={f.name + "__remove"} />지금 사진 지우기</label> : null}
    </div>
  );
}

function ImagesField({ f, id, initial }: { f: Field; id: string; initial: string[] }) {
  const [added, setAdded] = useState<string[]>([]);
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}</label>
      <span className="hint">여러 장을 한 번에 고를 수 있습니다. 올린 순서대로 [사진1], [사진2]... 번호가 붙습니다. 체크를 끄고 저장하면 그 사진이 빠집니다.</span>
      {initial.length ? (
        <div className="thumbs">
          {initial.map((src, i) => <label key={src}><img src={src} alt="" /><span><input type="checkbox" name={f.name + "__keep"} value={src} defaultChecked /> [사진{i + 1}] 남기기</span></label>)}
        </div>
      ) : null}
      <input id={id} name={f.name + "__files"} type="file" accept="image/*" multiple className="input" onChange={(e) => setAdded(Array.from(e.target.files ?? []).map((x) => URL.createObjectURL(x)))} />
      {added.length ? <div className="thumbs">{added.map((src, i) => <label key={src}><img src={src} alt="" /><span>새 사진 [사진{initial.length + i + 1}]</span></label>)}</div> : null}
    </div>
  );
}
