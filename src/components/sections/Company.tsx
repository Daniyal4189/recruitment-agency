import { siteConfig as s } from "@/config/site";
import { existsSync } from "node:fs";
import { Card, Chip } from "../ui/Elements";
import { wa } from "../layout/Header";
import { guides } from "@/data/recruitment";
import { Check, type LucideIcon } from "lucide-react";
import Gallery from "../ui/Gallery";
import Photo from "../ui/Photo";
import { Block, SectionHeading } from "../ui/SectionHeading";
export const asset = (src: string) => (existsSync("public" + src) ? src : "");
export function Tags({ list }: { list: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {list.map((x) => (
        <Chip key={x}>{x}</Chip>
      ))}
    </div>
  );
}
export function Info({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card flex gap-4 p-6">
      <span className="iconBox">
        <Icon size={22} />
      </span>
      <div>
        <h3 className="text-base mb-1">{title}</h3>
        <div className="text-sm text-muted leading-6">{children}</div>
      </div>
    </div>
  );
}
export function About({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <section id="about">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[.84fr_1fr] lg:gap-[50px]">
            <SectionHeading
              eyebrow={"About " + s.name}
              title={`A licensed overseas employment promoter serving employers since ${s.established}.`}
              subtitle={s.history}
            />
            <Card className="min-w-0 self-start lg:min-h-[437px]">
              <p className="text-muted leading-[1.65] mb-5">{s.intro}</p>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {[
                  ["Official mobile", s.whatsapp[0], wa(s.whatsapp[0])],
                  ["Email", s.email, "mailto:" + s.email],
                  ["Licence", s.licence, ""],
                  [
                    "Head office",
                    s.office.split(", ")[2] +
                      ", " +
                      s.office.split(", ").at(-1),
                    "",
                  ],
                ].map(([k, v, url]) => (
                  <div className="fact" key={k}>
                    <span className="kicker">{k}</span>
                    {url ? <a href={url}>{v}</a> : v}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
      {!compact && <Leadership />}
    </>
  );
}
export function Leadership() {
  return (
    <>
      <Block eyebrow={s.name} title="Why choose us">
        <div className="grid md:grid-cols-2 gap-5 mb-7">
          {s.why.map((x) => (
            <div className="flex gap-3" key={x}>
              <Check className="text-brand-600 shrink-0" />
              {x}
            </div>
          ))}
        </div>
        <Tags list={s.highlights} />
      </Block>
      <Block
        eyebrow="Our Leadership"
        title="Messages from the people leading Al Baig Enterprises."
        subtitle="Our CEO and COO share their perspectives on screening candidates, training workers and building employer partnerships."
      >
        <div className="grid xl:grid-cols-2 gap-6">
          {s.leaders.map((l) => (
            <article
              className="card flex flex-col sm:flex-row gap-5"
              key={l.name}
            >
              <div className="relative w-32 aspect-[4/5] self-start shrink-0 rounded-xl overflow-hidden">
                <Photo src={asset(l.photo)} alt={l.name} />
              </div>
              <div>
                <h3>{l.name}</h3>
                <span className="text-sm font-semibold text-muted">
                  {l.role}
                </span>
                <div
                  aria-hidden
                  className="text-6xl font-serif text-brand-600 h-12 mt-5"
                >
                  “
                </div>
                <blockquote className="leading-7">{l.message}</blockquote>
              </div>
            </article>
          ))}
        </div>
      </Block>
    </>
  );
}
export function Services() {
  return (
    <>
      <Block
        id="services"
        eyebrow={s.labels.services}
        title={
          s.why[3] +
          " Complete recruitment support from talent hunt to deployment."
        }
      >
        <div className="cards">
          {s.services.map((x, i) => (
            <Card key={x.title}>
              <span className="number-tile">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </Card>
          ))}
        </div>
        <h3 className="mt-12 text-2xl">Recruitment journey</h3>
        <ol className="grid lg:grid-cols-7 my-6">
          {s.journey.map((x, i) => (
            <li
              key={x}
              className="flex items-center lg:flex-col gap-3 lg:text-center relative py-2 text-sm font-semibold after:absolute after:left-5 after:top-8 after:w-px after:h-full lg:after:w-full lg:after:h-px lg:after:left-1/2 lg:after:top-7 after:bg-brand-200 last:after:hidden"
            >
              <span className="relative z-10 rounded-full bg-brand-600 text-white size-10 grid place-items-center">
                {i + 1}
              </span>
              {x}
            </li>
          ))}
        </ol>
        <p className="text-muted text-sm">{s.labels.note}</p>
      </Block>

      <Block
        id="countries"
        eyebrow="Where We Work"
        title={
          s.why[5] +
          " " +
          "Specialized in Middle East, Europe, UK, USA and Canada."
        }
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {s.regions.map((x) => (
            <Card key={x} href="/#contact-form" className="destination">
              <span className="kicker">Recruitment destination</span>
              <h3>{x}</h3>
              <p>Manpower recruitment from Pakistan</p>
            </Card>
          ))}
        </div>
      </Block>
      <Block
        id="sectors"
        eyebrow="Profession Categories"
        title={`Manpower recruitment from Pakistan since ${s.established}. ${s.intro}`}
      >
        <div className="cards">
          {s.industries.map((x) => (
            <Card key={x.title} className="media-card">
              <div className="relative aspect-[4/3]">
                <Photo src={asset(x.image)} alt={x.title} />
              </div>
              <div className="caption">
                <span className="kicker">In-demand role</span>
                <h3>{x.title}</h3>
                <p>{x.roles.join(" • ")}</p>
              </div>
            </Card>
          ))}
        </div>
        <h3 className="mt-10 mb-5">All recruitment categories</h3>
        <Tags list={s.categories} />
      </Block>
      <Block
        id="markets"
        eyebrow="Market focus"
        title={s.tagline + " — Saudi Arabia, Qatar and UAE"}
        subtitle={s.why[1]}
      >
        <div className="cards">
          {Object.entries(s.marketFlags).map(([slug, flag]) => {
            const guide = guides.find((g) => g.slug === slug);
            if (!guide) return null;
            const country = guide.title.replace("Recruitment for ", "");
            return (
              <Card key={slug} className="market" href={"/recruitment/" + slug}>
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-[18px] shadow-md">
                  <Photo src={asset(flag)} alt={"Flag of " + country} />
                </div>
                <h3>{country}</h3>
                <p>{guide.intro}</p>
                <Tags list={s.highlights} />
              </Card>
            );
          })}
        </div>
      </Block>
    </>
  );
}
export function Credentials() {
  return (
    <Block
      id="credentials"
      eyebrow="Trust Documents"
      title="Unveiling Excellence"
    >
      <div className="grid gap-5 md:grid-cols-3">
        <a
          href="/assets/licence/oep-renewal-2022-2024.jpg"
          target="_blank"
          rel="noopener noreferrer"
          className="card relative block aspect-video overflow-hidden p-0 md:p-0"
        >
          <Photo
            src="/assets/licence/oep-renewal-2022-2024.jpg"
            alt="Al Baig Enterprises OEP licence renewal, 2022–2024"
            contain
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-wine px-3 py-1 text-xs font-semibold text-white">
            2022–2024 renewal
          </span>
        </a>
        {[12, 13].map((page) => {
          const src = `/assets/licence/unveiling-excellence-${page}.jpg`;
          return (
            <a
              key={page}
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="card block overflow-hidden p-0 md:p-0"
            >
              <div className="relative aspect-video">
                <Photo src={src} alt={`Unveiling Excellence, company profile page ${page}`} contain />
              </div>
            </a>
          );
        })}
      </div>
    </Block>
  );
}
export function Training({
  includeCredentials = true,
}: {
  includeCredentials?: boolean;
}) {
  return (
    <>
      <Block
        id="training"
        eyebrow="Training & Trade Testing"
        title={s.tradeCenter.name + "."}
        subtitle="Explore the training center and its approach to preparing workers for overseas employment."
      >
        <div className="split lg:grid-cols-[2fr_3fr]">
          <div>
            <div className="relative w-44 h-24 mb-5 rounded-xl overflow-hidden">
              <Photo
                src={asset(s.trainingLogo)}
                alt={s.tradeCenter.name}
                contain
              />
            </div>
            <p>{s.training}</p>
          </div>
          <Gallery photos={s.gallery.map(asset)} label="Trade training" />
        </div>
      </Block>
      {includeCredentials && <Credentials />}
    </>
  );
}
