import { items } from "@/lib/supabase/server";
import { meta } from "@/config/site";
import List from "@/components/sections/List";
export const generateMetadata = () => meta("Vacancies", "/jobs");
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; country?: string; category?: string }>;
}) {
  const rows = await items("jobs"),
    p = await searchParams;
  const fields = ["country", "category"] as const;
  return (
    <section>
      <div className="wrap">
        <h1>Vacancies</h1>
        <form className="grid sm:grid-cols-4 items-end gap-4 mb-8">
          <label>
            Search
            <input name="q" defaultValue={p.q} />
          </label>
          {fields.map((f) => (
            <label key={f} className="capitalize">
              {f}
              <select name={f} defaultValue={p[f]}>
                <option value="">All</option>
                {Array.from(new Set(rows.map((r) => r[f]))).map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          ))}
          <button>Search</button>
        </form>
        <List
          jobs
          rows={rows.filter(
            (r) =>
              fields.every((f) => !p[f] || r[f] === p[f]) &&
              [r.title, r.company, r.description]
                .join(" ")
                .toLowerCase()
                .includes(String(p.q || "").toLowerCase()),
          )}
        />
      </div>
    </section>
  );
}
