"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { FOUNDATION, MONTHLY_DONATIONS, MONTHLY_GOAL, STAGES, zar } from "@/lib/data";
import { Card, PageHeader, ProgressBar, Score } from "@/components/ui";

export default function Dashboard() {
  const { leads } = useStore();
  const open = leads.filter((l) => !["pledged", "recurring"].includes(l.stage));
  const won = leads.filter((l) => ["pledged", "recurring"].includes(l.stage));
  const pipelineValue = open.reduce((s, l) => s + l.value, 0);
  const wonValue = won.reduce((s, l) => s + l.value, 0);
  const last = MONTHLY_DONATIONS.at(-1)!;
  const intlShare = last.intl / (last.sa + last.intl);
  const max = Math.max(...MONTHLY_DONATIONS.map((m) => m.sa + m.intl));
  const goalPct = (MONTHLY_GOAL.raised / MONTHLY_GOAL.target) * 100;

  const kpis = [
    { label: "Open pipeline", value: zar(pipelineValue), note: `${open.length} active leads` },
    { label: "Pledged & recurring", value: zar(wonValue), note: `${won.length} partners per year` },
    { label: "International share (Nov)", value: `${Math.round(intlShare * 100)}%`, note: `Target: above ${FOUNDATION.intlShare * 100}%` },
    { label: "Conversion rate", value: `${Math.round((won.length / leads.length) * 100)}%`, note: "Leads that pledged" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" subtitle={`Annual budget ${zar(FOUNDATION.annualBudget)} · ${FOUNDATION.childrenPerWeek} children reached every week`} />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {kpis.map((k) => (
          <Card key={k.label}>
            <p className="text-sm text-muted">{k.label}</p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums">{k.value}</p>
            <p className="text-xs text-muted mt-1">{k.note}</p>
          </Card>
        ))}
      </div>

      <div className="grid xl:grid-cols-3 gap-4 mb-6">
        <Card className="xl:col-span-2">
          <div className="flex justify-between items-baseline mb-4">
            <h2 className="font-bold">Donations by source</h2>
            <div className="flex gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-ink" />South Africa</span>
              <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-amy" />International</span>
            </div>
          </div>
          <div className="flex items-end gap-4 h-52">
            {MONTHLY_DONATIONS.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-xs text-muted opacity-0 group-hover:opacity-100 tabular-nums">{zar(m.sa + m.intl)}</span>
                <div className="w-full flex flex-col gap-0.5" style={{ height: `${((m.sa + m.intl) / max) * 85}%` }}>
                  <div className="bg-amy rounded-t-md" style={{ flex: m.intl }} title={`International ${zar(m.intl)}`} />
                  <div className="bg-ink rounded-b-md" style={{ flex: m.sa }} title={`SA ${zar(m.sa)}`} />
                </div>
                <span className="text-xs text-muted">{m.month}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="font-bold">Monthly goal</h2>
          <p className="text-sm text-muted mt-1">{MONTHLY_GOAL.label}</p>
          <p className="text-3xl font-extrabold mt-4 tabular-nums">{Math.round(goalPct)}%</p>
          <ProgressBar value={goalPct} className="mt-2" />
          <p className="text-sm text-muted mt-2 tabular-nums">{zar(MONTHLY_GOAL.raised)} of {zar(MONTHLY_GOAL.target)} · {MONTHLY_GOAL.donors} donors</p>
          <Link href="/engagement" className="inline-block mt-4 text-sm font-semibold text-amy-dark hover:underline">View engagement →</Link>
        </Card>
      </div>

      <div className="grid xl:grid-cols-2 gap-4">
        <Card>
          <h2 className="font-bold mb-4">Pipeline by stage</h2>
          <div className="space-y-3">
            {STAGES.map((s) => {
              const ls = leads.filter((l) => l.stage === s.id);
              const v = ls.reduce((a, l) => a + l.value, 0);
              return (
                <div key={s.id} className="grid grid-cols-[120px_1fr_100px] items-center gap-3 text-sm">
                  <span className="text-muted">{s.label}</span>
                  <ProgressBar value={(v / Math.max(1, pipelineValue + wonValue)) * 100 * 2.5} className="h-2" />
                  <span className="text-right tabular-nums">{zar(v)}</span>
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <div className="flex justify-between mb-4">
            <h2 className="font-bold">Hottest leads</h2>
            <Link href="/leads" className="text-sm font-semibold text-amy-dark hover:underline">Open pipeline →</Link>
          </div>
          <ul className="divide-y divide-black/5">
            {[...open].sort((a, b) => b.fitScore - a.fitScore).slice(0, 5).map((l) => (
              <li key={l.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <p className="font-semibold truncate">{l.name}</p>
                  <p className="text-xs text-muted">{l.country} · {STAGES.find((s) => s.id === l.stage)?.label}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="tabular-nums">{zar(l.value)}</span>
                  <Score value={l.fitScore} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
