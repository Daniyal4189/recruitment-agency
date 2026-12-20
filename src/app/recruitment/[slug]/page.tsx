import { guides } from "@/data/recruitment";
import { meta } from "@/config/site";
import { notFound } from "next/navigation";
import Link from "next/link";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
async function read({ params }: Props) {
  const { slug } = await params;
  return guides.find((x) => x.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const g = await read(props);
  return meta(g.title, "/recruitment/" + g.slug, g.intro);
}
export default async function Page(props: Props) {
  const g = await read(props);
  return (
    <section>
      <div className="wrap">
        <div className="eyebrow">Recruitment from Pakistan</div>
        <h1>{g.title}</h1>
        <p className="text-lg">{g.intro}</p>
        <div className="grid md:grid-cols-2 gap-5 my-8">
          {g.blocks.map(([title, text]) => (
            <article key={title} className="card">
              <h2 className="text-2xl mb-3">{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <Link className="btn" href="/#contact-form">
          Discuss your requirements
        </Link>
      </div>
    </section>
  );
}
