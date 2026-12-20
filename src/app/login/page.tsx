import Login from "@/components/forms/Login";
import { meta } from "@/config/site";
export const generateMetadata = () => meta("Admin login", "/login");
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ denied?: string }>;
}) {
  return (
    <section>
      <div className="wrap max-w-md">
        <h1>Admin login</h1>
        {(await searchParams).denied && <p>Administrator access required.</p>}
        <Login />
      </div>
    </section>
  );
}
