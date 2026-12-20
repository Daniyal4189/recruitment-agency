import Link from "next/link";
import type { ReactNode } from "react";
type Props = { children: ReactNode; className?: string };
export function Card({
  children,
  className = "",
  href,
}: Props & { href?: string }) {
  const style = "card " + className;
  return href ? (
    <Link href={href} className={style}>
      {children}
    </Link>
  ) : (
    <article className={style}>{children}</article>
  );
}
export function Button({
  href,
  children,
  className = "",
}: Props & { href: string }) {
  return (
    <Link className={"btn " + className} href={href}>
      {children}
    </Link>
  );
}
export function Chip({ children }: Props) {
  return <span className="tag">{children}</span>;
}
