# Al Baig Enterprises

Next.js App Router with TypeScript and Tailwind. Use Node 24 and npm. Run commands from the project root.

## Company content

Company data lives in src/config/content.ts. The default origin is https://www.albaig.net. Keep showClients false in src/config/site.ts until permission is confirmed. Copy the images to public/assets using the configured filenames and rebuild after copying. If using a local kit, copy only the six public folders.

```sh
mkdir -p public/assets
for folder in logos team sectors training licence banners; do
  cp -R "kit/assets/$folder" public/assets/
done
```

Never upload kit or documents to a public directory. Keep the original kit outside deployment artifacts. Check logo and licence filenames against the paths used by the components. Gallery entries should start with /assets/training/.

## Supabase

1. Create a new project. Run supabase/schema.sql once in SQL Editor. The migration is an identical alternative. Check Storage for the private cvs bucket created by SQL. If provisioning separately, create cvs with public access disabled, a 5 MiB limit and application/pdf and application/msword allowed.
2. In Authentication disable public signups. Create the first confirmed administrator with email and a strong password in Users. Set the site URL in Auth settings.
3. Install and configure locally.

```sh
npm install
cp -n .env.example .env.local
```

Fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY from project settings. Set SUPABASE_SERVICE_ROLE_KEY only on the server. ADMIN_EMAILS is a comma-separated list of confirmed admin addresses. Set NEXT_PUBLIC_SITE_URL to the origin without a trailing slash. Restart after changing environment variables.

```sh
npm run lint
npm run build
npm run dev
```

Open http://localhost:3000 and /admin. With no credentials public lists are empty and writes unavailable. Database policies limit direct public queries. Admin access is mediated by verified server requests using the service role because Postgres cannot read the app's ADMIN_EMAILS. Direct authenticated database clients do not receive elevated permissions. Four jobs and three posts start as drafts. Replace or delete them before publishing. Use lowercase hyphenated slugs and local cover paths such as /assets/banners/photo.jpg.

## Deployment

Import the repository into Vercel with the Next.js preset and project root unchanged. Configure all five variables for each environment and redeploy. Set the production origin in Supabase Auth. Verify the contact inbox, a test vacancy and application, private CV download, exports, publication status and logout before launch. Check the hosting request body limit with a 5 MiB multipart upload. Use a host supporting that payload or implement signed direct uploads if necessary.

The in-memory limiter is per process. Configure upstream abuse controls for production and monitor direct anonymous inserts, which can bypass HTTP form checks. Trust forwarded IP headers only behind a proxy that overwrites them. Treat uploaded files as untrusted and scan before opening. Set retention and access rules for applicant data.

## Contact email

Set `RESEND_API_KEY` on the server and verify the sender domain in Resend.
The sender defaults to `contact@albaig.net` and the recipient defaults to the
company email. Override these with `RESEND_FROM_EMAIL` and `CONTACT_TO_EMAIL`.
Redeploy after changing Vercel variables.

Contact enquiries use both email and Supabase when configured. Either can
accept a submission independently. Email-only enquiries will not appear in
the admin dashboard. Job applications still require Supabase.
