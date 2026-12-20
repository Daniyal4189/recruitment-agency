import { z } from "zod";
import { db, configured } from "./supabase/server";
const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d ()-]{7,25}$/)
  .refine((x) => x.replace(/\D/g, "").length >= 7);
const common = z.object({
  website: z.literal(""),
  full_name: z.string().trim().min(2).max(120),
  message: z.string().trim().max(5000),
});
const contact = common.extend({
  email_or_phone: z.union([phone, z.email().max(254)]),
  company: z.string().max(180),
  message: z.string().trim().min(1).max(5000),
});
const application = common.extend({
  phone,
  email: z.email().max(254),
  job_id: z.uuid(),
});
const hits = new Map<string, number>();
const fail = (error: string, status = 400) =>
  Response.json({ error }, { status });
export async function submit(req: Request, apply = false) {
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    "local";
  if ((hits.get(ip) || 0) >= 5)
    return fail("Please try again in a minute.", 429);
  if (!hits.has(ip)) setTimeout(() => hits.delete(ip), 60000);
  hits.set(ip, (hits.get(ip) || 0) + 1);
  if (Number(req.headers.get("content-length")) > (apply ? 5300000 : 30000))
    return fail("File or message too large.", 413);
  const form = await req.formData().catch(() => null);
  if (!form) return fail("Invalid submission.");
  const result = (apply ? application : contact).safeParse(
    Object.fromEntries(form),
  );
  if (!result.success)
    return fail("Check your name, contact details and message.");
  if (!configured) return fail("Submissions are currently unavailable.", 503);
  const { website, ...values } = result.data;
  if (website) return fail("Invalid submission.");
  if ("job_id" in values) {
    const file = form.get("cv");
    if (!(file instanceof File) || file.size > 5242880)
      return fail("Choose a PDF or DOC up to 5 MB.");
    const header = Buffer.from(await file.slice(0, 8).arrayBuffer()).toString(
      "hex",
    );
    const pdf =
      file.name.toLowerCase().endsWith(".pdf") &&
      header.startsWith("255044462d");
    if (
      !pdf &&
      !(
        file.name.toLowerCase().endsWith(".doc") &&
        header === "d0cf11e0a1b11ae1"
      )
    )
      return fail("Invalid PDF or DOC.");
    const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!secret) return fail("Uploads unavailable.", 503);
    const bucket = db(secret).storage.from("cvs");
    const cv_path = crypto.randomUUID() + (pdf ? ".pdf" : ".doc");
    if (
      (
        await bucket.upload(cv_path, file, {
          contentType: pdf ? "application/pdf" : "application/msword",
        })
      ).error
    )
      return fail("Upload failed.", 502);
    if (
      (
        await db()
          .from("job_applications")
          .insert({ ...values, cv_path })
      ).error
    ) {
      await bucket.remove([cv_path]);
      return fail("Application could not be saved.", 502);
    }
  } else if (
    (
      await db()
        .from("contact_messages")
        .insert({ ...values, company: values.company || null })
    ).error
  )
    return fail("Request could not be saved.", 502);
  return Response.json({ ok: true });
}
