"use client";

import { useState } from "react";
import { Sparkles, Plus, Check, Mail, ExternalLink, Loader2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { zar, type Lead, type Region } from "@/lib/data";
import type { Prospect } from "@/app/api/prospects/route";
import { Card, PageHeader, Score, Tag } from "@/components/ui";

const REGIONS = ["South Africa", "Netherlands", "United Kingdom", "United States", "Germany"];
const PRESETS = [
  { label: "SA corporates needing B-BBEE Skills Development points", region: "South Africa", donorType: "companies", sector: "" },
  { label: "Dutch foundations funding SA education", region: "Netherlands", donorType: "foundations and trusts", sector: "" },
  { label: "UK philanthropists with South African ties", region: "United Kingdom", donorType: "philanthropists", sector: "" },
  { label: "US donors linked to Amy Biehl's legacy", region: "United States", donorType: "foundations and philanthropists", sector: "" },
];

export default function ProspectsPage() {
  const { leads, addLead } = useStore();
  const [form, setForm] = useState({ region: "South Africa", donorType: "companies", sector: "", extra: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ prospects: Prospect[]; sources: { uri: string; title?: string }[]; mock: boolean; grounded?: boolean } | null>(null);
  const [openEmail, setOpenEmail] = useState<string | null>(null);

  const search = async (f = form) => {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/prospects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Search failed");
    } finally {
      setLoading(false);
    }
  };

  const inPipeline = (name: string) => leads.some((l) => l.name.toLowerCase() === name.toLowerCase());

  const add = (p: Prospect) => {
    const region = (REGIONS.includes(p.country) ? p.country : "Other") as Region;
    const lead: Lead = {
      id: crypto.randomUUID(), name: p.name, type: p.type, contact: "", role: "", email: "", country: region,
      sector: p.sector, stage: "prospect", value: p.suggestedAsk, recurring: false, owner: region === "South Africa" ? "Thandi M." : "Pieter vd B.",
      programme: (p.programme as Lead["programme"]) || "General", motivations: p.motivations, fitScore: p.fitScore,
      source: "AI Prospect Finder", lastContact: new Date().toISOString().slice(0, 10),
      activities: [{ date: new Date().toISOString().slice(0, 10), kind: "note", text: `AI rationale: ${p.rationale}${p.website ? ` (${p.website})` : ""}` }],
    };
    addLead(lead);
  };

  const input = "rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-amy w-full";

  return (
    <>
      <PageHeader title="AI Prospect Finder" subtitle="Gemini with Google Search finds companies and philanthropists that match Amy Foundation's mission" />

      <Card className="mb-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {PRESETS.map((p) => (
            <button key={p.label} onClick={() => { const f = { ...form, ...p }; setForm(f); search(f); }}
              className="rounded-full border border-amy/40 bg-amy-50 text-amy-dark text-sm px-3 py-1 hover:bg-amy hover:text-white transition">
              {p.label}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-[1fr_1fr_1fr_auto] gap-3">
          <select value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} className={input}>
            {REGIONS.map((r) => <option key={r}>{r}</option>)}
          </select>
          <select value={form.donorType} onChange={(e) => setForm({ ...form, donorType: e.target.value })} className={input}>
            <option value="companies">Companies</option>
            <option value="foundations and trusts">Foundations and trusts</option>
            <option value="philanthropists">High-net-worth philanthropists</option>
          </select>
          <input value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} placeholder="Sector (optional), e.g. mining, tech" className={input} />
          <button onClick={() => search()} disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-amy hover:bg-amy-dark text-white font-semibold px-5 py-2 text-sm disabled:opacity-60">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />} Find prospects
          </button>
        </div>
        <input value={form.extra} onChange={(e) => setForm({ ...form, extra: e.target.value })}
          placeholder="Extra guidance (optional), e.g. focus on companies with Cape Town offices" className={`${input} mt-3`} />
      </Card>

      {error && <Card className="mb-6 border-red-200 text-red-700 text-sm">{error}</Card>}
      {loading && <p className="text-muted flex items-center gap-2"><Loader2 className="animate-spin" size={16} /> Searching the web and scoring fit. This takes 10 to 30 seconds…</p>}

      {result && !loading && (
        <>
          {result.mock && (
            <Card className="mb-4 bg-amy-50! text-sm">
              Demo mode: add <code className="font-mono">GEMINI_API_KEY</code> to <code className="font-mono">.env.local</code> to get real prospects found with Google Search.
            </Card>
          )}
          <div className="grid xl:grid-cols-2 gap-4">
            {result.prospects.map((p) => {
              const added = inPipeline(p.name);
              return (
                <Card key={p.name}>
                  <div className="flex justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-lg leading-tight">{p.name}</h3>
                      <p className="text-sm text-muted">{p.country} · {p.sector} · {p.type}</p>
                    </div>
                    <Score value={p.fitScore} />
                  </div>
                  <div className="flex flex-wrap gap-1.5 my-3">{p.motivations.map((m) => <Tag key={m}>{m}</Tag>)}</div>
                  <p className="text-sm">{p.rationale}</p>
                  <p className="text-sm mt-2"><span className="text-muted">Suggested ask:</span> <b className="tabular-nums">{zar(p.suggestedAsk)}</b>/yr · {p.programme}</p>
                  {openEmail === p.name && (
                    <pre className="whitespace-pre-wrap font-sans text-sm bg-surface rounded-lg p-3 mt-3 border border-black/5">{p.outreach}</pre>
                  )}
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => !added && add(p)} disabled={added}
                      className={`flex items-center gap-1.5 rounded-lg text-sm font-semibold px-3 py-1.5 ${added ? "bg-amy-100 text-amy-dark" : "bg-amy text-white hover:bg-amy-dark"}`}>
                      {added ? <><Check size={14} /> In pipeline</> : <><Plus size={14} /> Add to pipeline</>}
                    </button>
                    <button onClick={() => setOpenEmail(openEmail === p.name ? null : p.name)}
                      className="flex items-center gap-1.5 rounded-lg border border-black/10 text-sm px-3 py-1.5 hover:border-amy">
                      <Mail size={14} /> Outreach draft
                    </button>
                    {p.website && (
                      <a href={p.website.startsWith("http") ? p.website : `https://${p.website}`} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-lg border border-black/10 text-sm px-3 py-1.5 hover:border-amy">
                        <ExternalLink size={14} /> Website
                      </a>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
          {result.sources.length > 0 && (
            <Card className="mt-4">
              <h3 className="font-bold text-sm mb-2">Sources used by the AI</h3>
              <ul className="text-sm space-y-1">
                {result.sources.map((s) => (
                  <li key={s.uri}><a href={s.uri} target="_blank" rel="noreferrer" className="text-amy-dark hover:underline">{s.title || s.uri}</a></li>
                ))}
              </ul>
              <p className="text-xs text-muted mt-3">AI output can be wrong. Check each prospect before you reach out.</p>
            </Card>
          )}
        </>
      )}
    </>
  );
}
