import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { AlbumUpload } from "@/components/admin/AlbumItems";
import { addAlbumItems, deleteAlbumItem, deleteRecord, saveRecord } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";
import { youtubeId, ytThumb } from "@/lib/youtube";

export default async function Edit({ params, searchParams }: { params: Promise<{ resource: string; id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { resource, id } = await params;
  const { saved } = await searchParams;
  const res = getResource(resource);
  if (!res) notFound();
  const isNew = id === "new";
  if (isNew && res.canCreate === false) notFound();
  const { db } = await requireAdmin();

  let values: Record<string, unknown> = {};
  if (!isNew) {
    const { data } = await db.from(res.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    values = data;
  }
  const relOptions: Record<string, { id: string; label: string }[]> = {};
  for (const f of res.fields.filter((f) => f.type === "relation" && f.relation)) {
    const { data } = await db.from(f.relation!.table).select(`id, ${f.relation!.label}`).order(f.relation!.order || "id");
    relOptions[f.name] = ((data ?? []) as unknown as Record<string, string>[]).map((d) => ({ id: d.id, label: d[f.relation!.label] }));
  }

  const title = isNew ? `새 ${res.item}` : String(values.title ?? values.name ?? res.item);
  const items = res.key === "albums" && !isNew ? ((await db.from("album_items").select("*").eq("album_id", id).order("sort")).data ?? []) : [];

  return (
    <>
      <Link href={`/admin/${res.key}`} className="more">{res.label} 목록</Link>
      <h1 style={{ margin: "12px 0" }}>{title}</h1>
      {res.help ? <p className="admin-help">{res.help}</p> : null}
      <AdminForm action={saveRecord.bind(null, res.key, isNew ? null : id)} fields={res.fields} values={values} relOptions={relOptions} saved={Boolean(saved)} />

      {res.key === "albums" && !isNew && (
        <section style={{ marginTop: 40, maxWidth: 820 }}>
          <h2 className="h-title">이 앨범의 사진과 영상 ({items.length})</h2>
          <AlbumUpload action={addAlbumItems.bind(null, id)} />
          <div className="thumbs" style={{ marginTop: 18 }}>
            {items.map((it: Record<string, string | null>) => {
              const yid = youtubeId(it.youtube_url);
              return (
                <div key={it.id as string} style={{ display: "grid", gap: 6 }}>
                  <img src={it.image_url || (yid ? ytThumb(yid) : "")} alt="" style={{ width: "100%", aspectRatio: 1, objectFit: "cover", borderRadius: 8 }} />
                  <form action={deleteAlbumItem.bind(null, id, it.id as string)}><button className="btn btn-sm btn-soft btn-block">빼기</button></form>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {!isNew && (
        <form action={deleteRecord.bind(null, res.key, id)} style={{ marginTop: 40, maxWidth: 820, paddingTop: 20, borderTop: "1px solid var(--color-rule)" }}>
          <p className="muted" style={{ marginBottom: 10 }}>이 {res.item}을(를) 지우면 되돌릴 수 없습니다.{res.key === "albums" ? " 앨범 안의 사진도 함께 지워집니다." : ""}</p>
          <ConfirmDelete label={`이 ${res.item} 삭제`} />
        </form>
      )}
    </>
  );
}

function ConfirmDelete({ label }: { label: string }) {
  return (
    <details>
      <summary className="btn btn-sm btn-soft" style={{ listStyle: "none" }}>{label}</summary>
      <div style={{ marginTop: 10 }}><button className="btn btn-danger btn-sm">정말 삭제합니다</button></div>
    </details>
  );
}
