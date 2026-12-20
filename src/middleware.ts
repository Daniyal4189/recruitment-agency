import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
export async function middleware(req: NextRequest) {
  const login = NextResponse.redirect(new URL("/login", req.url));
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return login;
  let res = NextResponse.next({ request: req });
  const {
    data: { user },
  } = await createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll(list) {
          list.forEach((c) => req.cookies.set(c.name, c.value));
          res = NextResponse.next({ request: req });
          list.forEach((c) => res.cookies.set(c.name, c.value, c.options));
        },
      },
    },
  ).auth.getUser();
  return user?.email_confirmed_at &&
    user.email &&
    process.env.ADMIN_EMAILS?.toLowerCase()
      .split(",")
      .map((x) => x.trim())
      .includes(user.email.toLowerCase())
    ? res
    : login;
}
export const config = { matcher: "/admin/:path*" };
