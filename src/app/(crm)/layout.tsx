import Image from "next/image";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { currentUser, logout } from "@/lib/auth";
import { StoreProvider } from "@/lib/store";
import { Nav } from "@/components/Nav";
import { LogOut } from "lucide-react";

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ink" />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/login");
  return (
    <StoreProvider>
      <div className="min-h-screen flex">
        <aside className="w-64 shrink-0 bg-ink text-white flex flex-col p-4 sticky top-0 h-screen">
          <div className="flex items-center gap-3 px-2 mb-8">
            <Image src="/amy-logo.jpg" alt="Amy Foundation" width={44} height={44} className="rounded-lg" />
            <div>
              <p className="font-bold leading-tight">Amy Foundation</p>
              <p className="text-xs text-amy font-semibold uppercase tracking-wide">Sponsor CRM</p>
            </div>
          </div>
          <Nav />
          <div className="mt-auto border-t border-white/10 pt-4 px-2 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-white/50">{user.role}</p>
            </div>
            <form action={logout}>
              <button title="Sign out" className="text-white/50 hover:text-white"><LogOut size={18} /></button>
            </form>
          </div>
        </aside>
        <main className="flex-1 p-8 min-w-0">{children}</main>
      </div>
    </StoreProvider>
  );
}
