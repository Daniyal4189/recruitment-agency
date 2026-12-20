import Link from "next/link";
import Image from "next/image";
import { existsSync } from "node:fs";
import {
  Globe,
  MessageCircle,
  Mail,
  ShieldCheck,
  Phone,
  MapPin,
} from "lucide-react";
import { siteConfig as s } from "@/config/site";
import Navigation from "./Menu";
import { SectionHeading } from "../ui/SectionHeading";
const links = {
  About: "/#about",
  Services: "/#services",
  Countries: "/#countries",
  "Training Center": "/#training",
  Vacancies: "/jobs",
  Blog: "/blog",
  Contact: "/#contact",
};
export const wa = (n: string) => "https://wa.me/" + n.replace(/\D/g, "");
export const phone = (n: string) => "tel:" + n.replaceAll(" ", "");
export const chat =
  wa(s.whatsapp[0]) +
  "?text=" +
  encodeURIComponent(
    "Hello " + s.name + ", I would like to discuss my workforce requirements.",
  );
function Logo() {
  return (
    <Link className="flex gap-3 items-center" href="/">
      {existsSync("public/assets/logos/logo-main.jpg") ? (
        <Image
          src="/assets/logos/logo-main.jpg"
          width={60}
          height={60}
          alt={s.name}
          className="rounded-full shadow-xl size-12 sm:size-[60px]"
        />
      ) : (
        <Globe size={42} strokeWidth={1.5} />
      )}
      <span>
        <strong className="block text-lg sm:text-xl">{s.name}</strong>
        <span className="text-[9px] sm:text-[11px] uppercase font-black tracking-[.13em]">
          {s.legalName.split("(")[1].replace(")", "")}
        </span>
      </span>
    </Link>
  );
}
export default function Header() {
  return (
    <>
      <div className="bg-brand-600 text-white text-xs">
        <div className="wrap flex items-center justify-between gap-2 py-2.5 whitespace-nowrap text-[10px] sm:text-xs">
          <span className="flex gap-2 items-center">
            <ShieldCheck size={15} />
            <span className="hidden md:inline">Licence No.</span> {s.licence}
          </span>
          <a
            className="text-white hover:text-white hover:underline flex gap-2 items-center"
            href={wa(s.whatsapp[0])}
          >
            <MessageCircle size={15} />
            <span className="hidden lg:inline">Official WhatsApp:</span>{" "}
            {s.whatsapp[0]}
          </a>
          <a
            className="text-white hover:text-white hover:underline flex gap-2 items-center"
            href={"mailto:" + s.email}
          >
            <Mail size={15} />
            <span className="hidden md:inline">Email:</span>
            <span className="hidden sm:inline">{s.email}</span>
            <span className="sm:hidden">Email</span>
          </a>
        </div>
      </div>
      <Navigation brand={<Logo />}>
        {Object.entries(links)
          .filter(([key]) => key !== "Training Center")
          .map(([k, v]) => (
            <Link key={k} href={v}>
              {k}
            </Link>
          ))}
        <Link className="training-link" href={links["Training Center"]}>
          Training
        </Link>
        <Link className="btn" href="/#contact">
          {s.labels.recruit}
        </Link>
      </Navigation>
      <a className="whatsapp-float" href={chat} aria-label="Chat on WhatsApp">
        <span>
          <Phone size={15} fill="currentColor" />
        </span>
        WhatsApp
      </a>
    </>
  );
}
export function Footer() {
  return (
    <footer className="bg-wine text-white">
      <div className="wrap">
        <SectionHeading
          eyebrow="Contact & resources"
          title="Connect with Al Baig Enterprises"
          subtitle={s.intro}
        />
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr] text-sm leading-6">
          <div>
            <Logo />
            <p className="mt-4">
              Since {s.established} · {s.tagline}
            </p>
          </div>
          <div>
            <h3>Quick Links</h3>
            {(
              [
                "Vacancies",
                "Blog",
                "Services",
                "Training Center",
                "Contact",
              ] as const
            ).map((x) => (
              <Link className="block py-1" key={x} href={links[x]}>
                {x}
              </Link>
            ))}
          </div>
          <div>
            <h3>Regions</h3>
            {s.regions.map((x) => (
              <Link className="block py-1" key={x} href="/#contact">
                {x}
              </Link>
            ))}
          </div>
          <div className="grid gap-2">
            <h3>Contact</h3>
            {[...s.whatsapp, ...s.tel].map((x, i) => (
              <a
                className="flex gap-2 items-center"
                key={x}
                href={i < 2 ? wa(x) : phone(x)}
              >
                <Phone size={15} />
                {x}
              </a>
            ))}
            <a className="flex gap-2 items-center" href={"mailto:" + s.email}>
              <Mail size={15} />
              {s.email}
            </a>
            {[s.office, s.branch].map((x) => (
              <div key={x} className="flex gap-2">
                <MapPin className="mt-1 shrink-0" size={15} />
                {x}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-white/25 mt-10 pt-6 flex gap-3 flex-wrap justify-between text-sm">
          © {new Date().getFullYear()} {s.name}
          <span>Licence No. {s.licence}</span>
        </div>
      </div>
    </footer>
  );
}
