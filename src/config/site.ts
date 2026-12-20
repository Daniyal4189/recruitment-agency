import { content } from "./content";
const c = content.company;
const [construction, industrial, hospitality, healthcare] = content.sectors;

export const siteConfig = {
  ...content,
  ...c,
  showClients: false,
  description: c.legalName,
  intro: c.subTagline,
  licence: c.oepLicense,
  validity: c.licenseValidFrom + " to " + c.licenseValidTo,
  office: c.headOffice,
  branch: c.branchOffice,
  tel: c.officeTel,
  why: content.whyChooseUs,
  leaders: content.leadership,
  journey: [
    "Requirement",
    "Talent hunt",
    "Shortlisting",
    "Medical & training",
    "Final interview",
    "Visa & protector",
    "Ticketing & emigration",
  ],
  marketFlags: {
    "saudi-arabia": "/assets/flags/saudi-arabia.jpg",
    qatar: "/assets/flags/qatar.avif",
    uae: "/assets/flags/uae.jpg",
  },
  industries: [
    {
      title: "Construction Workers",
      image: construction.image,
      roles: ["Aluminum workers", "Furniture carpenters"],
    },
    {
      title: "Drivers & Operators",
      image: "/assets/sectors/drivers.avif",
      roles: ["Drivers", "Heavy equipment operators"],
    },
    {
      title: "Logistics & Warehouse",
      image: "/assets/sectors/logistics.avif",
      roles: ["Warehouse staff", "Equipment operators"],
    },
    { ...healthcare, title: "Doctors & Healthcare" },
    {
      ...industrial,
      title: "Engineers & Technicians",
      roles: ["Engineers", "Technical and production roles"],
    },
    { ...hospitality, title: "Hospitality Staff" },
  ],
  categories: content.recruitmentCategories,
  regions: content.specializedCountries,
  training: content.tradeCenter.text,
  trainingLogo: content.tradeCenter.logo,
  gallery: content.tradeCenter.gallery,
  invitation: content.collaboration,
  disclaimer: content.clientsNote,
};
export const base = process.env.NEXT_PUBLIC_SITE_URL || "https://" + c.website;
export function meta(
  title: string,
  path: string,
  description: string = siteConfig.intro,
) {
  return { title, description, alternates: { canonical: path } };
}
