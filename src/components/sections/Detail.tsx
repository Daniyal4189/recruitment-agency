import { items } from "@/lib/supabase/server";
import { meta, siteConfig } from "@/config/site";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import Schema from "../ui/Schema";
import Request from "../forms/Request";
import Image from "next/image";
export type Props = { params: Promise<{ slug: string }> };
export async function detail({ params }: Props, job: boolean) {
  const { slug } = await params;
  const [r] = await items(job ? "jobs" : "blog_posts", slug);
  if (!r) notFound();
  return {
    metadata: meta(
      r.title,
      (job ? "/jobs/" : "/blog/") + slug,
      r.excerpt || r.description,
    ),
    page: (
      <section>
        <article className="wrap max-w-3xl">
          <h1>{r.title}</h1>
          {job ? (
            <>
              <Schema
                value={{
                  "@type": "JobPosting",
                  title: r.title,
                  description: r.description,
                  datePosted: r.created_at,
                  hiringOrganization: {
                    "@type": "Organization",
                    name: r.company || siteConfig.name,
                  },
                  jobLocation: {
                    "@type": "Place",
                    address: {
                      "@type": "PostalAddress",
                      addressCountry: r.country,
                    },
                  },
                }}
              />
              <strong>
                {[r.company, r.country, r.category, r.salary]
                  .filter(Boolean)
                  .join(" · ")}
              </strong>
              <p>{r.description}</p>
              <h2>Requirements</h2>
              <p>{r.requirements}</p>
              <h2>Apply</h2>
              <Request job={r.id} />
            </>
          ) : (
            <>
              {r.cover_image && (
                <Image
                  src={r.cover_image}
                  width={900}
                  height={500}
                  alt={r.title}
                />
              )}
              <Markdown
                components={{ h1: ({ children }) => <h2>{children}</h2> }}
                disallowedElements={["img"]}
              >
                {r.content}
              </Markdown>
            </>
          )}
        </article>
      </section>
    ),
  };
}
