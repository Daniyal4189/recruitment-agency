import Link from "next/link";
import type { Item } from "@/lib/supabase/server";
export default function List({
  rows,
  jobs = false,
}: {
  rows: Item[];
  jobs?: boolean;
}) {
  return rows.length ? (
    <div className="cards">
      {rows.map((r) => (
        <Link
          key={r.id}
          className="card hover:-translate-y-1"
          href={(jobs ? "/jobs/" : "/blog/") + r.slug}
        >
          <h3>{r.title}</h3>
          <p>
            {jobs
              ? [r.country, r.category, r.salary].filter(Boolean).join(" · ")
              : r.excerpt}
          </p>
          {jobs ? "View vacancy" : "Read article"} →
        </Link>
      ))}
    </div>
  ) : (
    <p>No {jobs ? "vacancies" : "articles"} to display.</p>
  );
}
