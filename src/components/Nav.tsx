"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Columns3, Sparkles, Trophy } from "lucide-react";

const items = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads pipeline", icon: Columns3 },
  { href: "/prospects", label: "AI Prospect Finder", icon: Sparkles },
  { href: "/engagement", label: "Donor engagement", icon: Trophy },
];

export function Nav() {
  const path = usePathname();
  return (
    <nav className="space-y-1">
      {items.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
              active ? "bg-amy text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
            <Icon size={18} /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
