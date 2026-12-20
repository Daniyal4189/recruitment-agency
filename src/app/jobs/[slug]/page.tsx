import { detail, Props } from "@/components/sections/Detail";
export const dynamic = "force-dynamic";
export async function generateMetadata(props: Props) {
  return (await detail(props, true)).metadata;
}
export default async function Page(props: Props) {
  return (await detail(props, true)).page;
}
