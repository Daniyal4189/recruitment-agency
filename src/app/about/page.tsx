import { About } from "@/components/sections/Company";
import { meta } from "@/config/site";
export const generateMetadata = () => meta("About", "/about");
export default function Page() {
  return (
    <>
      <h1 className="wrap pt-12">About</h1>
      <About />
    </>
  );
}
