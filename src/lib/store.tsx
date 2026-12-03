"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LEADS, type Lead } from "./data";

interface Store {
  leads: Lead[];
  updateLead: (id: string, patch: Partial<Lead>) => void;
  addLead: (lead: Lead) => void;
}

const Ctx = createContext<Store | null>(null);
const KEY = "amy-crm-leads-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(LEADS);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage after mount
    if (saved) setLeads(JSON.parse(saved));
  }, []);

  const persist = (next: Lead[]) => {
    setLeads(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  return (
    <Ctx.Provider
      value={{
        leads,
        updateLead: (id, patch) => persist(leads.map((l) => (l.id === id ? { ...l, ...patch } : l))),
        addLead: (lead) => persist([lead, ...leads]),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside StoreProvider");
  return s;
}
