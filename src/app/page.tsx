import { Card, Button, Chip } from "@/components/ui/Elements";
import { Leadership, Credentials } from "@/components/sections/Company";
import {
  About,
  Services,
  Training,
  Tags,
  Info,
  asset,
} from "@/components/sections/Company";
import { SectionHeading, Block } from "@/components/ui/SectionHeading";
import { chat, wa, phone } from "@/components/layout/Header";
import Photo from "@/components/ui/Photo";
import { guides } from "@/data/recruitment";
import {
  Building2,
  MapPin,
  MessageCircle,
  Phone,
  Mail,
  Globe,
  ShieldCheck,
  Newspaper,
} from "lucide-react";
import { base, meta, siteConfig as s } from "@/config/site";
import Schema from "@/components/ui/Schema";
import Request from "@/components/forms/Request";
import { items } from "@/lib/supabase/server";
import Link from "next/link";
export const dynamic = "force-dynamic";
export const generateMetadata = () => meta(s.tagline, "/");
export default async function Home() {
  const rows = await items("blog_posts", undefined, 6);
  return (
    <>
      <Schema
        value={{
          "@type": "EmploymentAgency",
          name: s.name,
          url: base,
          description: s.intro,
          legalName: s.legalName,
          foundingDate: String(s.established),
          email: s.email,
          telephone: s.officeTel,
          address: [s.headOffice, s.branchOffice],
          contactPoint: s.whatsapp.map((telephone) => ({
            "@type": "ContactPoint",
            telephone,
            contactType: "WhatsApp",
          })),
          identifier: s.licence,
        }}
      />
      <section id="contact">
        <div className="wrap">
          <div className="split items-center">
            <SectionHeading
              eyebrow="Contact Us"
              title={
                <>
                  <span className="block">Ready to hire </span>
                  <span className="block">manpower </span>
                  <span className="block">from Pakistan?</span>
                </>
              }
              subtitle="Share your job categories, required headcount, experience levels and timelines. Our team will get back to you."
            />
            <div>
              <Request />
              <a className="btn outlineBtn mt-4 w-full" href={chat}>
                <MessageCircle size={19} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Info title="Head office" icon={Building2}>
              {s.office}
            </Info>
            <Info title="Branch office" icon={MapPin}>
              {s.branch}
            </Info>
            <Info title="WhatsApp" icon={MessageCircle}>
              {s.whatsapp.map((n) => (
                <a className="block" href={wa(n)} key={n}>
                  {n}
                </a>
              ))}
            </Info>
            <Info title="Office tel" icon={Phone}>
              {s.tel.map((n) => (
                <a className="block" href={phone(n)} key={n}>
                  {n}
                </a>
              ))}
            </Info>
            <Info title="Email" icon={Mail}>
              <a href={"mailto:" + s.email}>{s.email}</a>
            </Info>
            <Info title="Website" icon={Globe}>
              <a href={"https://" + s.website}>{s.website}</a>
            </Info>
            <div className="sm:col-span-2 flex flex-wrap items-center justify-center gap-2 content-center">
              <span className="tag">Established {s.established}</span>
              <span className="tag">
                <ShieldCheck size={16} />
                {s.licence}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="workforce">
        <div className="wrap">
          <div className="split items-center">
            <div>
              <SectionHeading
                hero
                eyebrow="Overseas Employment Promoter in Pakistan"
                title="International workforce solutions from Pakistan for the Middle East and Europe."
                subtitle={s.intro + " " + s.history.split(". ")[0] + "."}
              />
              <div className="flex gap-3 flex-wrap">
                <Button href="#contact">{s.labels.recruit}</Button>
                <Button className="outlineBtn" href="/jobs">
                  View Vacancies
                </Button>
              </div>
            </div>
            <div className="hero-frame">
              <div className="relative aspect-square overflow-hidden rounded-[28px] grid grid-cols-2 sm:grid-cols-4 gap-0.5">
                {s.sectors.map((x) => (
                  <div key={x.title} className="relative">
                    <Photo src={asset(x.image)} alt={x.title} />
                    <div className="absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-wine to-transparent pb-5 pt-12">
                      <Chip>{x.title.split(" ")[0]}</Chip>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="card mt-10 grid gap-5 md:grid-cols-3 md:divide-x divide-brand-100 text-center">
            {[
              ["Since " + s.established, "Overseas recruitment"],
              [s.licence, "Official licence"],
              [s.regions.slice(0, 2).join(" • "), "Market focus"],
            ].map(([v, k]) => (
              <div key={k}>
                <strong className="block text-2xl lg:text-3xl mb-1">{v}</strong>
                {k}
              </div>
            ))}
          </div>
        </div>
      </section>
      <About compact />
      <Services />
      <Credentials />
      <Block
        id="why"
        eyebrow="Why Us?"
        title={
          <>
            “{s.why[2]} {s.why[4]}”
          </>
        }
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {guides.map((g) => (
            <Card
              className="guide"
              key={g.slug}
              href={"/recruitment/" + g.slug}
            >
              <span className="kicker">{s.name}</span>
              <h3>{g.title}</h3>
              <p>{g.intro}</p>
            </Card>
          ))}
        </div>
      </Block>
      <Leadership />
      <Training includeCredentials={false} />
      <Block
        eyebrow="How We Work"
        title="Partnership, communication and a shared goal."
        subtitle="Our staff and employer partners work together to prepare candidates for the roles they will fill."
      >
        <div className="split">
          <div>
            <p>{s.teamwork.text}</p>
            <ul className="list-disc marker:text-brand-600 pl-5 space-y-4">
              {s.teamwork.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="card bg-brand-600 text-white">
            <h3 className="text-white text-2xl">{s.labels.invite}</h3>
            <p>{s.collaboration}</p>
            <a className="btn outlineBtn" href="#contact">
              Discuss your requirements
            </a>
          </div>
        </div>
      </Block>
      {s.showClients && (
        <Block
          eyebrow="International Experience"
          title="Employers we have worked with."
          subtitle={s.disclaimer}
        >
          <div className="cards">
            {Object.entries(s.clients).map(([k, v]) => (
              <div key={k} className="card">
                <h3>{k}</h3>
                <Tags list={v} />
              </div>
            ))}
          </div>
        </Block>
      )}
      <Block
        eyebrow="Blog & News"
        title="Guides for employers and job seekers."
        subtitle="Find articles on hiring, job applications and preparing for work overseas."
        align="center"
      >
        {rows.length ? (
          <div className="cards">
            {rows.map((r) => (
              <Link className="card" key={r.id} href={"/blog/" + r.slug}>
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                  <Photo
                    src={r.cover_image ? asset(r.cover_image) : ""}
                    alt={r.title}
                  />
                </div>
                <time dateTime={r.created_at}>
                  {new Date(r.created_at).toLocaleDateString("en-GB", {
                    dateStyle: "long",
                  })}
                </time>
                <h3 className="mt-3">{r.title}</h3>
                <p className="text-muted">{r.excerpt}</p>Read more →
              </Link>
            ))}
          </div>
        ) : (
          <div className="card text-center">
            <span className="iconBox mb-3">
              <Newspaper />
            </span>
            <h3>No articles yet</h3>Check back for recruitment guides and
            updates.
          </div>
        )}
        <div className="text-center mt-6">
          <Link className="btn outlineBtn" href="/blog">
            View all blogs
          </Link>
        </div>
      </Block>
    </>
  );
}
