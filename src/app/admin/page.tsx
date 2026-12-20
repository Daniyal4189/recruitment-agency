import { admin } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { meta } from "@/config/site";
import { z } from "zod";
import { Logout } from "@/components/forms/Login";
export const dynamic = "force-dynamic";
export const generateMetadata = () => meta("Administration", "/admin");
const tables = [
  "contact_messages",
  "job_applications",
  "jobs",
  "blog_posts",
] as const;
const fields = {
  jobs: [
    "title",
    "slug",
    "company",
    "country",
    "category",
    "salary",
    "description",
    "requirements",
  ],
  blog_posts: ["title", "slug", "excerpt", "content", "cover_image"],
};
const label = (s: string) => s.replaceAll("_", " ");
async function save(f: FormData) {
  "use server";
  const client = await admin();
  const t = z.enum(tables).parse(f.get("table")),
    id = z.union([z.uuid(), z.literal("")]).parse(f.get("id"));
  const q = client.from(t);
  if (t === "jobs" || t === "blog_posts") {
    const values = Object.fromEntries(
      fields[t].map((k) => [k, String(f.get(k) || "").trim()]),
    );
    const flag = t === "jobs" ? "is_active" : "is_published";
    const row = { ...values, [flag]: f.has(flag) };
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(values.slug) || !values.title)
      throw Error("Invalid title or slug");
    if (
      values.cover_image &&
      !/^\/assets\/[\w/-]+\.(png|jpg|webp|jpeg)$/.test(values.cover_image)
    )
      throw Error("Invalid image path");
    const { error } = await (id
      ? f.get("action") === "delete" && f.has("confirm")
        ? q.delete().eq("id", id)
        : q.update(row).eq("id", id)
      : q.insert(row));
    if (error) throw Error(error.message);
  } else {
    const { error } = await q.update({ is_read: true }).eq("id", id);
    if (error) throw Error(error.message);
  }
  revalidatePath("/admin");
}
type Row = Record<string, string | boolean>;
function Editor({
  table,
  row = {},
}: {
  table: keyof typeof fields;
  row?: Row;
}) {
  const flag = table === "jobs" ? "is_active" : "is_published";
  return (
    <details className="card">
      <summary>
        {String(row.title || "Create new")} · {row[flag] ? "Live" : "Draft"}
      </summary>
      <form action={save} className="grid gap-4 mt-5">
        <input type="hidden" name="table" value={table} />
        <input type="hidden" name="id" value={String(row.id || "")} />
        {fields[table].map((k) => (
          <label key={k}>
            {label(k)}
            {["description", "content", "requirements", "excerpt"].includes(
              k,
            ) ? (
              <textarea
                required={["description", "content"].includes(k)}
                rows={6}
                name={k}
                defaultValue={String(row[k] || "")}
              />
            ) : (
              <input
                name={k}
                required={["title", "slug", "country", "category"].includes(k)}
                pattern={k === "slug" ? "[a-z0-9]+(-[a-z0-9]+)*" : undefined}
                placeholder={
                  k === "cover_image"
                    ? "/assets/banners/photo.jpg"
                    : k === "slug"
                      ? "lowercase-with-hyphens"
                      : ""
                }
                defaultValue={String(row[k] || "")}
              />
            )}
          </label>
        ))}
        <label>
          {label(flag)}
          <input
            className="w-auto"
            type="checkbox"
            defaultChecked={!!row[flag]}
            name={flag}
          />
        </label>
        <button>Save</button>
        {row.id && (
          <>
            <label>
              Confirm deletion
              <input className="w-auto" type="checkbox" name="confirm" />
            </label>
            <button className="outlineBtn" name="action" value="delete">
              Delete
            </button>
          </>
        )}
      </form>
    </details>
  );
}
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ table?: string; p?: string }>;
}) {
  const client = await admin(),
    params = await searchParams,
    t = z.enum(tables).catch("contact_messages").parse(params.table),
    p = Math.max(0, parseInt(params.p || "0") || 0);
  const { data, error } = await client
    .from(t)
    .select("*")
    .order("created_at", { ascending: false })
    .range(p * 25, p * 25 + 24);
  if (error) throw Error(error.message);
  return (
    <section>
      <div className="wrap grid gap-5">
        <h1>Administration</h1>
        <Logout />
        <nav className="flex gap-4 flex-wrap">
          {tables.map((x) => (
            <a key={x} className="capitalize" href={"?table=" + x}>
              {label(x)}
            </a>
          ))}
        </nav>
        <h2 className="capitalize">{label(t)}</h2>
        {t === "jobs" || t === "blog_posts" ? (
          <>
            <Editor table={t} />
            {data.map((r) => (
              <Editor key={r.id} table={t} row={r} />
            ))}
          </>
        ) : (
          <>
            <a href={"/admin/export?table=" + t}>Export CSV</a>
            {await Promise.all(
              data.map(async (r) => {
                const signed = r.cv_path
                  ? (
                      await client.storage
                        .from("cvs")
                        .createSignedUrl(r.cv_path, 300, { download: true })
                    ).data?.signedUrl
                  : undefined;
                return (
                  <div className="card" key={r.id}>
                    <h3>
                      {r.is_read ? "Read" : "New"} · {r.full_name}
                    </h3>
                    {Object.entries(r)
                      .filter(
                        ([k]) => !["cv_path", "is_read", "id"].includes(k),
                      )
                      .map(([k, v]) => (
                        <p key={k}>
                          <b>{label(k)}</b> {String(v ?? "")}
                        </p>
                      ))}
                    {r.cv_path && <a href={signed}>Download CV</a>}
                    {!r.is_read && (
                      <form action={save}>
                        <input type="hidden" name="table" value={t} />
                        <input type="hidden" name="id" value={r.id} />
                        <button>Mark read</button>
                      </form>
                    )}
                  </div>
                );
              }),
            )}
          </>
        )}
        {p > 0 && <a href={"?table=" + t + "&p=" + (p - 1)}>Previous</a>}
        {data.length === 25 && (
          <a href={"?table=" + t + "&p=" + (p + 1)}>Next</a>
        )}
      </div>
    </section>
  );
}
