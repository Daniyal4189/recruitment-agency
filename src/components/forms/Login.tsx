"use client";
import { browser } from "@/lib/supabase/client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export function Logout() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await browser().auth.signOut();
        router.replace("/login");
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
export default function Login() {
  const router = useRouter();
  const [msg, set] = useState("");
  return (
    <form
      className="card grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        set("Signing in…");
        try {
          const { error } = await browser().auth.signInWithPassword({
            email: String(f.get("email")),
            password: String(f.get("password")),
          });
          if (!error) {
            router.replace("/admin");
            return;
          }
        } catch {
          set("Login unavailable.");
          return;
        }
        set("Sign-in failed.");
      }}
    >
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" required />
      </label>
      <button disabled={msg === "Signing in…"}>Sign in</button>
      {msg}
    </form>
  );
}
