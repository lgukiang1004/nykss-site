export function fmtDate(d: string | null | undefined, opts: { withYear?: boolean } = {}) {
  if (!d) return "";
  const date = new Date(d.length === 10 ? d + "T12:00:00" : d);
  const y = date.getFullYear(), m = date.getMonth() + 1, day = date.getDate();
  return opts.withYear === false ? `${m}월 ${day}일` : `${y}년 ${m}월 ${day}일`;
}
export function fmtShort(d: string | null | undefined) {
  if (!d) return "";
  const date = new Date(d.length === 10 ? d + "T12:00:00" : d);
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
}
export function fmtPrice(p: number | null | undefined) {
  if (p === null || p === undefined) return "";
  return "$" + Number(p).toLocaleString("en-US", { minimumFractionDigits: Number(p) % 1 ? 2 : 0 });
}
