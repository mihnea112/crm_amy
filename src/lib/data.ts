// Mock data for the Amy Foundation CRM demo.
// All organisations and people below are FICTIONAL placeholders.

export type Stage = "prospect" | "contacted" | "meeting" | "proposal" | "pledged" | "recurring";
export type LeadType = "company" | "individual" | "trust";
export type Region = "South Africa" | "Netherlands" | "United Kingdom" | "United States" | "Germany" | "Other";
export type Programme = "After School Programme" | "Vocational Skills Training" | "Youth Skills Development" | "General";

export interface Activity {
  date: string;
  kind: "email" | "call" | "meeting" | "note";
  text: string;
}

export interface Lead {
  id: string;
  name: string;
  type: LeadType;
  contact: string;
  role: string;
  email: string;
  country: Region;
  sector: string;
  stage: Stage;
  /** Expected annual value in ZAR */
  value: number;
  recurring: boolean;
  owner: string;
  programme: Programme;
  motivations: string[];
  fitScore: number;
  source: string;
  lastContact: string;
  activities: Activity[];
}

export const STAGES: { id: Stage; label: string }[] = [
  { id: "prospect", label: "Prospect" },
  { id: "contacted", label: "Contacted" },
  { id: "meeting", label: "Meeting" },
  { id: "proposal", label: "Proposal sent" },
  { id: "pledged", label: "Pledged" },
  { id: "recurring", label: "Recurring donor" },
];

export const TEAM = [
  { id: "kevin", name: "Kevin Chaplin", role: "Managing Director", email: "kevin@amy.demo" },
  { id: "thandi", name: "Thandi M.", role: "Fundraising Lead", email: "thandi@amy.demo" },
  { id: "pieter", name: "Pieter vd B.", role: "International Partnerships", email: "pieter@amy.demo" },
];

/** Impact tiers from amyfoundation.co.za/donate-today and the growth one-pager. */
export const IMPACT_TIERS = [
  { amount: 350, label: "Feeds one child for one month" },
  { amount: 9000, label: "One child, one year of After School Programme (incl. daily meal)" },
  { amount: 12000, label: "Trains one young adult for one year (Youth Skills Development)" },
];

export const FOUNDATION = {
  annualBudget: 15_000_000,
  saShare: 0.7,
  intlShare: 0.3,
  childrenPerWeek: 1400,
  yearsActive: 27,
};

const a = (date: string, kind: Activity["kind"], text: string): Activity => ({ date, kind, text });

export const LEADS: Lead[] = [
  {
    id: "l1", name: "Karoo Mining Holdings", type: "company", contact: "Lerato Dlamini", role: "Head of CSI",
    email: "csi@karoomining.demo", country: "South Africa", sector: "Mining", stage: "proposal", value: 480000,
    recurring: false, owner: "Thandi M.", programme: "Youth Skills Development",
    motivations: ["B-BBEE Skills Development", "Section 18A", "Youth employment"], fitScore: 91,
    source: "Referral", lastContact: "2026-11-28",
    activities: [a("2026-11-28", "email", "Sent proposal for 40 YSD learners"), a("2026-11-14", "meeting", "Site visit at Gugulethu centre")],
  },
  {
    id: "l2", name: "Cape Coastal Insurance", type: "company", contact: "Johan Meyer", role: "Transformation Manager",
    email: "johan@capecoastal.demo", country: "South Africa", sector: "Financial services", stage: "meeting", value: 240000,
    recurring: true, owner: "Thandi M.", programme: "Vocational Skills Training",
    motivations: ["B-BBEE SED points", "Section 18A"], fitScore: 84, source: "LinkedIn", lastContact: "2026-11-25",
    activities: [a("2026-11-25", "call", "Intro call, interested in SED spend before Feb year-end")],
  },
  {
    id: "l3", name: "Van der Berg Family Fund", type: "trust", contact: "Anneke van der Berg", role: "Trustee",
    email: "anneke@vdbfund.demo", country: "Netherlands", sector: "Family foundation", stage: "pledged", value: 375000,
    recurring: true, owner: "Pieter vd B.", programme: "After School Programme",
    motivations: ["Proof of impact", "Stichting Amy Nederland network"], fitScore: 95, source: "NL gala dinner", lastContact: "2026-11-20",
    activities: [a("2026-11-20", "email", "Pledge confirmed via Stichting Amy Nederland"), a("2026-10-30", "meeting", "Met at Amsterdam dinner")],
  },
  {
    id: "l4", name: "Northbridge Capital", type: "company", contact: "Emma Clarke", role: "Partner",
    email: "emma@northbridge.demo", country: "United Kingdom", sector: "Private equity", stage: "contacted", value: 150000,
    recurring: false, owner: "Pieter vd B.", programme: "Youth Skills Development",
    motivations: ["Gift Aid via UK Fund for Charities", "SA alumni"], fitScore: 72, source: "AI Prospect Finder", lastContact: "2026-11-18",
    activities: [a("2026-11-18", "email", "Intro email with 15s impact video")],
  },
  {
    id: "l5", name: "Sipho Ndlovu", type: "individual", contact: "Sipho Ndlovu", role: "Tech entrepreneur",
    email: "sipho@demo.mail", country: "South Africa", sector: "Technology", stage: "recurring", value: 50400,
    recurring: true, owner: "Thandi M.", programme: "After School Programme",
    motivations: ["Gugulethu roots", "Monthly giving"], fitScore: 88, source: "Cape Town Cycle Tour", lastContact: "2026-11-01",
    activities: [a("2026-11-01", "note", "Reached 6-month badge")],
  },
  {
    id: "l6", name: "Hudson Valley Giving Circle", type: "trust", contact: "Mark Peterson", role: "Chair",
    email: "mark@hvgc.demo", country: "United States", sector: "Giving circle", stage: "prospect", value: 200000,
    recurring: false, owner: "Pieter vd B.", programme: "General",
    motivations: ["Amy Biehl legacy", "501(c)(3) via US partner"], fitScore: 79, source: "AI Prospect Finder", lastContact: "2026-11-10",
    activities: [],
  },
  {
    id: "l7", name: "Winelands Logistics", type: "company", contact: "Fatima Adams", role: "HR Director",
    email: "fatima@winelands.demo", country: "South Africa", sector: "Logistics", stage: "contacted", value: 120000,
    recurring: false, owner: "Kevin Chaplin", programme: "Youth Skills Development",
    motivations: ["YES programme", "Learnership hiring pipeline"], fitScore: 76, source: "Event", lastContact: "2026-11-22",
    activities: [a("2026-11-22", "call", "Wants to hire 5 YSD graduates")],
  },
  {
    id: "l8", name: "Rotterdam Tech Collective", type: "company", contact: "Daan Visser", role: "CEO",
    email: "daan@rtc.demo", country: "Netherlands", sector: "Technology", stage: "meeting", value: 180000,
    recurring: true, owner: "Pieter vd B.", programme: "Vocational Skills Training",
    motivations: ["ESG reporting", "Employee volunteering"], fitScore: 81, source: "LinkedIn", lastContact: "2026-11-27",
    activities: [a("2026-11-27", "meeting", "Video call, asked for impact report 2025")],
  },
  {
    id: "l9", name: "Atlantic Seaboard Hotels", type: "company", contact: "Grace Molefe", role: "GM Marketing",
    email: "grace@ash.demo", country: "South Africa", sector: "Hospitality", stage: "prospect", value: 90000,
    recurring: false, owner: "Thandi M.", programme: "Vocational Skills Training",
    motivations: ["Hospitality skills", "Cultural tour partnership"], fitScore: 68, source: "AI Prospect Finder", lastContact: "2026-11-05",
    activities: [],
  },
  {
    id: "l10", name: "Oliver & Jane Hughes", type: "individual", contact: "Oliver Hughes", role: "Retired banker",
    email: "ohughes@demo.mail", country: "United Kingdom", sector: "Private wealth", stage: "recurring", value: 108000,
    recurring: true, owner: "Pieter vd B.", programme: "After School Programme",
    motivations: ["Visited Cape Town", "Gift Aid"], fitScore: 90, source: "Cultural tour", lastContact: "2026-10-15",
    activities: [a("2026-10-15", "note", "12-month badge sent with photo")],
  },
];

export const MONTHLY_DONATIONS = [
  { month: "Jun", sa: 880000, intl: 360000 },
  { month: "Jul", sa: 910000, intl: 340000 },
  { month: "Aug", sa: 860000, intl: 420000 },
  { month: "Sep", sa: 940000, intl: 390000 },
  { month: "Oct", sa: 900000, intl: 455000 },
  { month: "Nov", sa: 965000, intl: 470000 },
];

export const MONTHLY_GOAL = { label: "Help 20 young people learn job skills this month", target: 240000, raised: 171500, donors: 63 };

export const EVENT = {
  name: "Cape Town Cycle Tour 2027",
  date: "2027-03-14",
  target: 350000,
  riders: [
    { name: "Team Gugulethu Riders", raised: 68400, donors: 41 },
    { name: "Sipho Ndlovu", raised: 52100, donors: 33 },
    { name: "Karoo Mining Spinners", raised: 47900, donors: 18 },
    { name: "Lisa & Friends", raised: 31250, donors: 27 },
    { name: "Thandi M.", raised: 22800, donors: 19 },
    { name: "Rotterdam Wheels", raised: 18600, donors: 12 },
  ],
};

export const MONTHLY_DONORS = [
  { name: "Sipho Ndlovu", months: 7, amount: 4200, country: "South Africa" },
  { name: "Oliver & Jane Hughes", months: 13, amount: 9000, country: "United Kingdom" },
  { name: "Maria Jansen", months: 3, amount: 700, country: "Netherlands" },
  { name: "Ayanda K.", months: 2, amount: 350, country: "South Africa" },
  { name: "Ruth Goldberg", months: 6, amount: 1500, country: "United States" },
  { name: "Lukas Weber", months: 11, amount: 1050, country: "Germany" },
  { name: "Nomsa P.", months: 5, amount: 350, country: "South Africa" },
];

export const zar = (n: number) =>
  "R " + Math.round(n).toLocaleString("en-ZA").replace(/,/g, " ");
