import { admin } from "@/lib/supabase/server";
export async function GET(req: Request) {
  const client = await admin(),
    table = new URL(req.url).searchParams.get("table");
  if (table !== "contact_messages" && table !== "job_applications")
    return new Response(null, { status: 400 });
  const lines: string[] = [];
  for (let i = 0; ; i += 500) {
    const { data, error } = await client
      .from(table)
      .select("*")
      .order("id")
      .range(i, i + 499);
    if (error) return new Response(null, { status: 500 });
    if (!data.length) break;
    if (!i) lines.push(Object.keys(data[0]).join(","));
    for (const row of data)
      lines.push(
        Object.values(row)
          .map(
            (v) =>
              '"' +
              String(v ?? "")
                .replace(/^([\s]*[=+@-])/, "'$1")
                .replaceAll('"', '""') +
              '"',
          )
          .join(","),
      );
  }
  return new Response(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv;charset=utf-8",
      "Content-Disposition": 'attachment; filename="' + table + '.csv"',
      "Cache-Control": "private, no-store",
    },
  });
}
