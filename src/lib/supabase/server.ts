import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!,
  key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
export const configured = !!(url && key);
export const db = (secret = key) =>
  createClient(url, secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
export async function admin() {
  if (!configured) redirect("/login");
  const jar = await cookies();
  const {
    data: { user },
  } = await createServerClient(url, key, {
    cookies: { getAll: () => jar.getAll(), setAll: () => {} },
  }).auth.getUser();
  if (!user?.email_confirmed_at || !user.email || !allowed(user.email))
    redirect("/login?denied=1");
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY)
    throw Error("Missing server credentials");
  return db(process.env.SUPABASE_SERVICE_ROLE_KEY);
}
export function allowed(email: string) {
  return process.env.ADMIN_EMAILS?.toLowerCase()
    .split(",")
    .map((x) => x.trim())
    .includes(email.toLowerCase());
}
export type Item = {
  id: string;
  title: string;
  slug: string;
  country: string;
  category: string;
  description: string;
  requirements: string;
  company: string;
  salary: string;
  created_at: string;
  excerpt: string;
  content: string;
  cover_image: string;
};
export async function items(
  table: "jobs" | "blog_posts",
  slug?: string,
  limit = 1000,
): Promise<Item[]> {
  if (!configured) return [];
  let q = db()
    .from(table)
    .select("*")
    .eq(table === "jobs" ? "is_active" : "is_published", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (slug) q = q.eq("slug", slug);
  const { data, error } = await q;
  if (error) throw Error(error.message);
  return data;
}
