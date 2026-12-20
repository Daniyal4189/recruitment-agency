import "./globals.css";
import localFont from "next/font/local";
import Header, { Footer } from "@/components/layout/Header";
import { base, siteConfig as s } from "@/config/site";
const body = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--body",
});
const heading = localFont({
  src: "../../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2",
  variable: "--heading",
});
export const metadata = {
  metadataBase: new URL(base),
  title: { default: s.name, template: "%s | " + s.name },
  description: s.intro,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable + " " + heading.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
