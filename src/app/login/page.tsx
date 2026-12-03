"use client";

import Image from "next/image";
import { useActionState } from "react";
import { login } from "@/lib/auth";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <section className="hidden lg:flex flex-col justify-between bg-ink text-white p-12">
        <Image src="/amy-logo.jpg" alt="Amy Foundation" width={88} height={88} className="rounded-xl" />
        <div>
          <p className="text-amy font-semibold tracking-wide uppercase text-sm">Changing lives</p>
          <h1 className="text-4xl font-extrabold leading-tight mt-2">
            Every partner we find is another child in a safe place after school.
          </h1>
          <p className="text-white/60 mt-4 max-w-md">
            1 400 children every week. 27 years in Cape Town&apos;s communities. Built in memory of Amy Biehl.
          </p>
        </div>
        <p className="text-white/40 text-sm">Amy Foundation · Sponsor CRM</p>
      </section>
      <section className="flex items-center justify-center p-8">
        <form action={action} className="w-full max-w-sm space-y-4">
          <Image src="/amy-logo.jpg" alt="Amy Foundation" width={64} height={64} className="lg:hidden rounded-lg" />
          <h2 className="text-2xl font-bold">Sign in</h2>
          <p className="text-muted text-sm">Team access to leads, prospects and donor engagement.</p>
          <input name="email" type="email" required placeholder="you@amy.demo" defaultValue="thandi@amy.demo"
            className="w-full rounded-lg border border-black/10 bg-white px-3 py-2.5 outline-amy" />
          <input name="password" type="password" required placeholder="Password"
            className="w-full rounded-lg border border-black/10 bg-white px-3 py-2.5 outline-amy" />
          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
          <button disabled={pending} className="w-full rounded-lg bg-amy hover:bg-amy-dark text-white font-semibold py-2.5 disabled:opacity-60">
            {pending ? "Signing in…" : "Sign in"}
          </button>
          <p className="text-xs text-muted">Demo accounts: kevin@, thandi@, pieter@amy.demo. The password is in the README.</p>
        </form>
      </section>
    </main>
  );
}
