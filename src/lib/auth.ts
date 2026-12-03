"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { TEAM } from "./data";

// Demo-only auth: no database. Shared demo password lives in DEMO_PASSWORD (.env.local), default "amy-demo".
const COOKIE = "amy_session";

export async function login(_: unknown, form: FormData) {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const user = TEAM.find((u) => u.email === email);
  if (!user || password !== (process.env.DEMO_PASSWORD ?? "amy-demo")) {
    return { error: "Invalid email or password." };
  }
  (await cookies()).set(COOKIE, user.id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
  redirect("/");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/login");
}

export async function currentUser() {
  const id = (await cookies()).get(COOKIE)?.value;
  return TEAM.find((u) => u.id === id) ?? null;
}
