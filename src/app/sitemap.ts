import { guides } from "@/data/recruitment";
import { base } from "@/config/site";
import { items } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  return [
    "",
    "/about",
    "/services",
    "/training-center",
    "/jobs",
    "/blog",
    ...guides.map((g) => "/recruitment/" + g.slug),
    ...(await items("jobs")).map((r) => "/jobs/" + r.slug),
    ...(await items("blog_posts")).map((r) => "/blog/" + r.slug),
  ].map((path) => ({ url: base + path }));
}
