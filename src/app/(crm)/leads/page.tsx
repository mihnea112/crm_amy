"use client";

import { useState } from "react";
import { X, Building2, User, Landmark, Plus } from "lucide-react";
import { useStore } from "@/lib/store";
import { STAGES, TEAM, zar, type Lead, type Stage } from "@/lib/data";
import { PageHeader, Score, Tag } from "@/components/ui";

const typeIcon = { company: Building2, individual: User, trust: Landmark };

export default function LeadsPage() {
  const { leads, updateLead, addLead } = useStore();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<Stage | null>(null);

  const filtered = leads.filter(
    (l) =>
      (region === "all" || (region === "sa" ? l.country === "South Africa" : l.country !== "South Africa")) &&
      `${l.name} ${l.contact} ${l.sector}`.toLowerCase().includes(query.toLowerCase()),
  );
  const selected = leads.find((l) => l.id === selectedId) ?? null;

  const newLead = () => {
    const id = crypto.randomUUID();
    addLead({
      id, name: "New lead", type: "company", contact: "", role: "", email: "", country: "South Africa",
      sector: "", stage: "prospect", value: 0, recurring: false, owner: TEAM[1].name, programme: "General",
      motivations: [], fitScore: 50, source: "Manual", lastContact: new Date().toISOString().slice(0, 10), activities: [],
    });
    setSelectedId(id);
  };

  return (
    <>
      <PageHeader
        title="Leads pipeline"
        subtitle="Drag cards between stages. Changes are saved in this browser."
        action={
          <div className="flex gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…"
              className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-amy" />
            <select value={region} onChange={(e) => setRegion(e.target.value)}
              className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm">
              <option value="all">All regions</option>
              <option value="sa">South Africa</option>
              <option value="intl">International</option>
            </select>
            <button onClick={newLead} className="flex items-center gap-1.5 rounded-lg bg-amy hover:bg-amy-dark text-white text-sm font-semibold px-3 py-2">
              <Plus size={16} /> Add lead
            </button>
          </div>
        }
      />

      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const col = filtered.filter((l) => l.stage === stage.id);
          return (
            <div key={stage.id}
              onDragOver={(e) => { e.preventDefault(); setDragOver(stage.id); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => { updateLead(e.dataTransfer.getData("id"), { stage: stage.id }); setDragOver(null); }}
              className={`w-72 shrink-0 rounded-2xl p-3 transition ${dragOver === stage.id ? "bg-amy-100" : "bg-black/[0.03]"}`}>
              <div className="flex justify-between items-baseline px-1 mb-3">
                <h2 className="font-bold text-sm">{stage.label} <span className="text-muted font-normal">{col.length}</span></h2>
                <span className="text-xs text-muted tabular-nums">{zar(col.reduce((s, l) => s + l.value, 0))}</span>
              </div>
              <div className="space-y-2 min-h-24">
                {col.map((l) => {
                  const Icon = typeIcon[l.type];
                  return (
                    <button key={l.id} draggable onDragStart={(e) => e.dataTransfer.setData("id", l.id)}
                      onClick={() => setSelectedId(l.id)}
                      className="w-full text-left rounded-xl bg-white border border-black/5 shadow-sm p-3 hover:border-amy cursor-grab active:cursor-grabbing">
                      <div className="flex justify-between gap-2">
                        <p className="font-semibold text-sm flex items-center gap-1.5 min-w-0">
                          <Icon size={14} className="text-muted shrink-0" /><span className="truncate">{l.name}</span>
                        </p>
                        <Score value={l.fitScore} />
                      </div>
                      <p className="text-xs text-muted mt-1">{l.country} · {l.sector}</p>
                      <div className="flex justify-between items-center mt-2 text-xs">
                        <span className="font-semibold tabular-nums">{zar(l.value)}{l.recurring && <span className="text-amy-dark"> /yr ↻</span>}</span>
                        <span className="text-muted">{l.owner.split(" ")[0]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selected && <LeadDrawer lead={selected} onClose={() => setSelectedId(null)} onChange={(p) => updateLead(selected.id, p)} />}
    </>
  );
}

function LeadDrawer({ lead, onClose, onChange }: { lead: Lead; onClose: () => void; onChange: (p: Partial<Lead>) => void }) {
  const [note, setNote] = useState("");
  const field = "w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-amy";
  const addNote = () => {
    if (!note.trim()) return;
    const date = new Date().toISOString().slice(0, 10);
    onChange({ activities: [{ date, kind: "note", text: note.trim() }, ...lead.activities], lastContact: date });
    setNote("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={onClose}>
      <aside className="w-full max-w-md h-full bg-white overflow-y-auto p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start gap-3">
          <input value={lead.name} onChange={(e) => onChange({ name: e.target.value })} className="text-xl font-extrabold w-full outline-none" />
          <button onClick={onClose} className="text-muted hover:text-ink"><X /></button>
        </div>
        <div className="flex flex-wrap gap-1.5">{lead.motivations.map((m) => <Tag key={m}>{m}</Tag>)}</div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <label className="space-y-1"><span className="text-muted">Stage</span>
            <select value={lead.stage} onChange={(e) => onChange({ stage: e.target.value as Stage })} className={field}>
              {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select></label>
          <label className="space-y-1"><span className="text-muted">Owner</span>
            <select value={lead.owner} onChange={(e) => onChange({ owner: e.target.value })} className={field}>
              {TEAM.map((t) => <option key={t.id}>{t.name}</option>)}
            </select></label>
          <label className="space-y-1"><span className="text-muted">Contact</span>
            <input value={lead.contact} onChange={(e) => onChange({ contact: e.target.value })} className={field} /></label>
          <label className="space-y-1"><span className="text-muted">Role</span>
            <input value={lead.role} onChange={(e) => onChange({ role: e.target.value })} className={field} /></label>
          <label className="space-y-1 col-span-2"><span className="text-muted">Email</span>
            <input value={lead.email} onChange={(e) => onChange({ email: e.target.value })} className={field} /></label>
          <label className="space-y-1"><span className="text-muted">Annual value (ZAR)</span>
            <input type="number" value={lead.value} onChange={(e) => onChange({ value: Number(e.target.value) })} className={field} /></label>
          <label className="space-y-1"><span className="text-muted">Programme</span>
            <select value={lead.programme} onChange={(e) => onChange({ programme: e.target.value as Lead["programme"] })} className={field}>
              {["After School Programme", "Vocational Skills Training", "Youth Skills Development", "General"].map((p) => <option key={p}>{p}</option>)}
            </select></label>
          <label className="flex items-center gap-2 col-span-2">
            <input type="checkbox" checked={lead.recurring} onChange={(e) => onChange({ recurring: e.target.checked })} className="accent-amy" />
            Recurring / multi-year giving
          </label>
        </div>

        <div className="text-sm text-muted">
          {lead.country} · {lead.sector} · Source: {lead.source} · Last contact {lead.lastContact}
        </div>

        <div>
          <h3 className="font-bold mb-2">Activity</h3>
          <div className="flex gap-2 mb-3">
            <input value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addNote()}
              placeholder="Log a call, email or note…" className={field} />
            <button onClick={addNote} className="rounded-lg bg-amy text-white px-3 text-sm font-semibold">Add</button>
          </div>
          <ol className="space-y-3 border-l-2 border-amy-100 pl-4">
            {lead.activities.length === 0 && <li className="text-sm text-muted">No activity yet.</li>}
            {lead.activities.map((a, i) => (
              <li key={i} className="text-sm">
                <p className="text-xs text-muted uppercase tracking-wide">{a.date} · {a.kind}</p>
                <p>{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
