import { detail, Props } from "@/components/sections/Detail";
export const dynamic = "force-dynamic";
export async function generateMetadata(props: Props) {
  return (await detail(props, false)).metadata;
}
export default async function Page(props: Props) {
  return (await detail(props, false)).page;
}
