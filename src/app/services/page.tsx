import { Services } from "@/components/sections/Company";
import { meta } from "@/config/site";
export const generateMetadata = () => meta("Services", "/services");
export default function Page() {
  return (
    <>
      <h1 className="wrap pt-12">Services</h1>
      <Services />
    </>
  );
}
