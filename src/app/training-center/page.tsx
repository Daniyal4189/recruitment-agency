import { Training } from "@/components/sections/Company";
import { meta, siteConfig } from "@/config/site";
export const generateMetadata = () =>
  meta(
    siteConfig.tradeCenter.name,
    "/training-center",
    siteConfig.tradeCenter.text,
  );
export default function Page() {
  return (
    <>
      <h1 className="wrap pt-12">Training</h1>
      <Training />
    </>
  );
}
