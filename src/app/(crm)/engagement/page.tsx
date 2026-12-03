"use client";

import { useState } from "react";
import { Award, Bike, Copy, Check } from "lucide-react";
import { EVENT, IMPACT_TIERS, MONTHLY_DONORS, MONTHLY_GOAL, zar } from "@/lib/data";
import { Card, PageHeader, ProgressBar } from "@/components/ui";

const BADGES = [
  { months: 3, name: "Seedling", color: "bg-amy-100 text-amy-dark" },
  { months: 6, name: "Helping Hand", color: "bg-amy text-white" },
  { months: 12, name: "Life Changer", color: "bg-ink text-amy" },
];

export default function EngagementPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const goalPct = (MONTHLY_GOAL.raised / MONTHLY_GOAL.target) * 100;
  const eventRaised = EVENT.riders.reduce((s, r) => s + r.raised, 0);
  const riders = [...EVENT.riders].sort((a, b) => b.raised - a.raised);
  const top = riders[0].raised;

  const copyLink = (name: string) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    navigator.clipboard?.writeText(`https://amyfoundation.devman.co.za/?ref=${slug}`);
    setCopied(name);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <>
      <PageHeader title="Donor engagement" subtitle="Goal bar, event scoreboard and thank-you badges from the donor growth plan" />

      <Card className="mb-6 bg-ink! text-white">
        <div className="flex flex-wrap justify-between gap-4 items-end">
          <div>
            <p className="text-amy text-sm font-semibold uppercase tracking-wide">This month&apos;s goal</p>
            <h2 className="text-2xl font-extrabold mt-1">{MONTHLY_GOAL.label}</h2>
          </div>
          <p className="text-5xl font-extrabold text-amy tabular-nums">{Math.round(goalPct)}%</p>
        </div>
        <div className="h-5 rounded-full bg-white/10 overflow-hidden mt-5">
          <div className="h-full bg-amy rounded-full" style={{ width: `${goalPct}%` }} />
        </div>
        <div className="flex justify-between text-sm text-white/60 mt-2 tabular-nums">
          <span>{zar(MONTHLY_GOAL.raised)} raised by {MONTHLY_GOAL.donors} donors</span>
          <span>{zar(MONTHLY_GOAL.target - MONTHLY_GOAL.raised)} to go</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          {IMPACT_TIERS.map((t) => (
            <span key={t.amount} className="rounded-full border border-white/15 px-3 py-1 text-sm">
              <b className="text-amy">{zar(t.amount)}</b> · {t.label}
            </span>
          ))}
        </div>
      </Card>

      <div className="grid xl:grid-cols-2 gap-4">
        <Card>
          <div className="flex justify-between items-start mb-1">
            <h2 className="font-bold flex items-center gap-2"><Bike size={18} className="text-amy" /> {EVENT.name}</h2>
            <span className="text-xs text-muted">{EVENT.date}</span>
          </div>
          <p className="text-sm text-muted tabular-nums">{zar(eventRaised)} of {zar(EVENT.target)}</p>
          <ProgressBar value={(eventRaised / EVENT.target) * 100} className="mt-2 mb-5" />
          <ol className="space-y-3">
            {riders.map((r, i) => (
              <li key={r.name} className="grid grid-cols-[28px_1fr_auto_auto] items-center gap-3">
                <span className={`size-7 grid place-items-center rounded-full text-xs font-bold ${i === 0 ? "bg-amy text-white" : "bg-black/5"}`}>{i + 1}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{r.name}</p>
                  <div className="h-1.5 rounded-full bg-amy-50 mt-1"><div className="h-full rounded-full bg-amy" style={{ width: `${(r.raised / top) * 100}%` }} /></div>
                </div>
                <span className="text-sm tabular-nums text-right">{zar(r.raised)}<br /><span className="text-xs text-muted">{r.donors} donors</span></span>
                <button onClick={() => copyLink(r.name)} title="Copy personal donation link" className="text-muted hover:text-amy-dark">
                  {copied === r.name ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <h2 className="font-bold flex items-center gap-2 mb-1"><Award size={18} className="text-amy" /> Monthly donor badges</h2>
          <p className="text-sm text-muted mb-4">At 3, 6 and 12 months the donor gets a badge and a real photo from the programme.</p>
          <div className="grid grid-cols-3 gap-2 mb-5">
            {BADGES.map((b) => (
              <div key={b.months} className={`rounded-xl p-3 text-center ${b.color}`}>
                <p className="text-2xl font-extrabold">{b.months}</p>
                <p className="text-xs font-semibold">months · {b.name}</p>
              </div>
            ))}
          </div>
          <ul className="divide-y divide-black/5">
            {MONTHLY_DONORS.map((d) => {
              const earned = BADGES.filter((b) => d.months >= b.months);
              const next = BADGES.find((b) => d.months < b.months);
              const due = BADGES.some((b) => b.months === d.months);
              return (
                <li key={d.name} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <div>
                    <p className="font-semibold">{d.name}</p>
                    <p className="text-xs text-muted">{d.country} · {zar(d.amount)}/month · {d.months} months</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {earned.map((b) => <span key={b.months} title={b.name} className={`size-6 grid place-items-center rounded-full text-[10px] font-bold ${b.color}`}>{b.months}</span>)}
                    {due ? (
                      <span className="rounded-full bg-amy text-white text-xs font-semibold px-2 py-0.5">Send badge</span>
                    ) : next ? (
                      <span className="text-xs text-muted">{next.months - d.months} mo to {next.name}</span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </>
  );
}
