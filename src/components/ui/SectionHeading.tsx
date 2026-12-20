type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  hero?: boolean;
};
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  hero,
}: Props) {
  const Heading = hero ? "h1" : "h2";
  return (
    <div
      className={"section-heading " + (align === "center" ? "centered" : "")}
    >
      <div className="eyebrow">{eyebrow}</div>
      <Heading>{title}</Heading>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
export function Block({
  children,
  id,
  align = "center",
  ...props
}: Props & { children: React.ReactNode; id?: string }) {
  return (
    <section id={id}>
      <div className="wrap">
        <SectionHeading align={align} {...props} />
        {children}
      </div>
    </section>
  );
}
