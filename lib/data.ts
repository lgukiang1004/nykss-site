import "server-only";
import { hasSupabase } from "./supabase/env";
import { supabasePublic } from "./supabase/server";
import * as seed from "@/data/content";
import type { Album, AlbumItem, ClassSession, Column, Course, Post, Product, Video, VideoCategory } from "./types";

/**
 * 사이트 전체가 읽는 데이터.
 * Supabase 가 연결되어 있으면 DB 에서, 아니면 data/content.ts 의 처음 내용을 보여 줍니다(미리보기 모드).
 */
export const isPreview = !hasSupabase;

async function q<T>(fn: (db: ReturnType<typeof supabasePublic>) => PromiseLike<{ data: T | null; error: unknown }>, fallback: T): Promise<T> {
  if (!hasSupabase) return fallback;
  const { data, error } = await fn(supabasePublic());
  // 데이터베이스가 연결된 뒤에는 오류가 나도 처음 내용으로 대신하지 않습니다 (없는 글로 연결되는 것을 막기 위해)
  if (error) { console.error("[data]", error); return (Array.isArray(fallback) ? [] : fallback) as T; }
  return (data ?? fallback) as T;
}

const bySort = <T extends { sort: number }>(a: T, b: T) => a.sort - b.sort;
const byNewest = (a: Post, b: Post) => Number(b.is_pinned) - Number(a.is_pinned) || b.created_at.localeCompare(a.created_at);

export const getCourses = () =>
  q<Course[]>((db) => db.from("courses").select("*").eq("is_active", true).order("sort"), [...seed.seedCourses].sort(bySort));

export const getSessions = () =>
  q<ClassSession[]>((db) => db.from("class_sessions").select("*").eq("is_published", true).order("start_date", { ascending: true, nullsFirst: false }), seed.seedSessions);

export async function getSession(id: string) {
  return (await getSessions()).find((s) => s.id === id) ?? null;
}

export const getPosts = (board: Post["board"], limit = 200) =>
  q<Post[]>(
    (db) => db.from("posts").select("*").eq("board", board).eq("is_hidden", false).order("is_pinned", { ascending: false }).order("created_at", { ascending: false }).limit(limit),
    seed.seedPosts.filter((p) => p.board === board && !p.is_hidden).sort(byNewest).slice(0, limit),
  );

export async function getPost(id: string) {
  if (!hasSupabase) return seed.seedPosts.find((p) => p.id === id && !p.is_hidden) ?? null;
  const { data } = await supabasePublic().from("posts").select("*").eq("id", id).eq("is_hidden", false).maybeSingle();
  return (data as Post) ?? null;
}

export const getVideoCategories = () =>
  q<VideoCategory[]>((db) => db.from("video_categories").select("*").order("sort"), seed.seedVideoCategories);

export async function getVideos(categoryId?: string) {
  if (!hasSupabase) return seed.seedVideos.filter((v) => !categoryId || v.category_id === categoryId);
  let query = supabasePublic().from("videos").select("*").order("sort").limit(1000);
  if (categoryId) query = query.eq("category_id", categoryId);
  const { data } = await query;
  return (data as Video[]) ?? [];
}

export async function getVideoCounts(): Promise<Record<string, number>> {
  const vids = hasSupabase ? ((await supabasePublic().from("videos").select("category_id").limit(5000)).data as { category_id: string }[]) ?? [] : seed.seedVideos;
  return vids.reduce<Record<string, number>>((acc, v) => { if (v.category_id) acc[v.category_id] = (acc[v.category_id] || 0) + 1; return acc; }, {});
}

export const getFeaturedVideos = () =>
  q<Video[]>((db) => db.from("videos").select("*").eq("is_featured", true).order("created_at", { ascending: false }).limit(6), seed.seedVideos.filter((v) => v.is_featured).slice(0, 6));

export const getColumns = () =>
  q<Column[]>((db) => db.from("columns").select("*").eq("is_published", true).order("published_at", { ascending: false }), seed.seedColumns);

export async function getColumn(id: string) {
  return (await getColumns()).find((c) => c.id === id) ?? null;
}

export const getProducts = () =>
  q<Product[]>((db) => db.from("products").select("*").eq("is_active", true).order("sort"), seed.seedProducts);

export const getAlbums = () =>
  q<Album[]>((db) => db.from("albums").select("*").eq("is_published", true).order("event_date", { ascending: false, nullsFirst: false }), seed.seedAlbums);

export async function getAlbum(id: string) {
  const album = (await getAlbums()).find((a) => a.id === id) ?? null;
  if (!album) return null;
  const items = await q<AlbumItem[]>((db) => db.from("album_items").select("*").eq("album_id", id).order("sort"), seed.seedAlbumItems.filter((i) => i.album_id === id));
  return { album, items };
}
