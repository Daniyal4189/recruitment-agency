import { items } from "@/lib/supabase/server";
import { meta } from "@/config/site";
import List from "@/components/sections/List";
export const dynamic = "force-dynamic";
export const generateMetadata = () => meta("Blog", "/blog");
export default async function Page() {
  const rows = await items("blog_posts");
  return (
    <section>
      <div className="wrap">
        <h1>Blog</h1>
        <List rows={rows} />
      </div>
    </section>
  );
}
