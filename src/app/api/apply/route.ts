import { submit } from "@/lib/submit";
export function POST(req: Request) {
  return submit(req, true);
}
