import "server-only";
import { redirect } from "next/navigation";
import { hasSupabase } from "../supabase/env";
import { supabaseServer } from "../supabase/server";

export async function requireAdmin() {
  if (!hasSupabase) redirect("/admin/login?setup=1");
  const db = await supabaseServer();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await db.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login?denied=1");
  return { db, user };
}
