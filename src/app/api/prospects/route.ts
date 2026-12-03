import { GoogleGenAI } from "@google/genai";
import { currentUser } from "@/lib/auth";

export interface Prospect {
  name: string;
  type: "company" | "individual" | "trust";
  country: string;
  sector: string;
  website?: string;
  fitScore: number;
  motivations: string[];
  programme: string;
  rationale: string;
  suggestedAsk: number;
  outreach: string;
}

const FOUNDATION_CONTEXT = `
Amy Foundation (Amy Biehl Foundation), Cape Town, South Africa. Running for 27 years in memory of Amy Biehl, an American
Fulbright student killed in Gugulethu in 1993. Mission: a safe environment in vulnerable communities where children and youth
grow into emotionally well-rounded, contributing members of society.
Programmes: After School Programme (about 1400 children a week, ages 6-18, academics, arts, sport, life skills, daily meal);
Vocational Skills Training (grades 10-12); Youth Skills Development (unemployed youth 18-35, job skills and work placement).
Budget R15m per year: 70% from South Africa, 30% international. It wants to GROW international (NL via Stichting Amy Nederland,
UK via UK Fund for Charities, US via a US 501(c)(3) partner) and SA corporate giving.
SA corporates are motivated by B-BBEE scorecard points (Skills Development, Socio-Economic Development, YES), Section 18A tax receipts
and CSI. International donors want hard proof of impact and like monthly giving.
Impact tiers: R350 feeds a child for a month; R9 000 is one child for a year of the After School Programme; R12 000 trains one young adult for a year.`;

const MOCK: Prospect[] = [
  { name: "Example: SA bank CSI division", type: "company", country: "South Africa", sector: "Banking", fitScore: 88,
    motivations: ["B-BBEE SED", "Section 18A", "Youth employment"], programme: "Youth Skills Development",
    rationale: "Large SA banks have big B-BBEE Skills Development budgets and youth employment targets. Demo result: add GEMINI_API_KEY for real prospects.",
    suggestedAsk: 360000, outreach: "Dear CSI team, …" },
  { name: "Example: Dutch family foundation", type: "trust", country: "Netherlands", sector: "Philanthropy", fitScore: 82,
    motivations: ["Proof of impact", "Stichting Amy Nederland"], programme: "After School Programme",
    rationale: "Dutch family foundations already fund South African education. They can give through Stichting Amy Nederland. Demo result.",
    suggestedAsk: 180000, outreach: "Beste …" },
];

export async function POST(req: Request) {
  if (!(await currentUser())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { region, sector, donorType, extra } = await req.json();

  const key = process.env.GEMINI_API_KEY;
  if (!key) return Response.json({ prospects: MOCK, sources: [], mock: true });

  const prompt = `${FOUNDATION_CONTEXT}

TASK: Use Google Search to find 6 REAL, currently operating ${donorType || "companies, foundations or philanthropists"}
in ${region || "South Africa, Netherlands, UK or US"}${sector ? `, in the ${sector} sector` : ""} that are likely to sponsor Amy Foundation.
Look for evidence: existing CSI/ESG/education or youth employment giving, South African ties, B-BBEE obligations, published philanthropy.
For individuals, only include people with a PUBLIC record of philanthropy. Never invent personal contact details.
${extra ? `Extra instructions from the fundraiser: ${extra}` : ""}

Return ONLY a JSON array (no markdown fences), each item:
{"name":string,"type":"company"|"individual"|"trust","country":string,"sector":string,"website":string,
"fitScore":0-100,"motivations":string[] (max 4 short tags),"programme":"After School Programme"|"Vocational Skills Training"|"Youth Skills Development",
"rationale":string (2 sentences, cite the evidence),"suggestedAsk":number (ZAR per year),
"outreach":string (a warm first email of about 90 words from Amy Foundation that mentions the evidence and one impact tier)}`;

  try {
    const ai = new GoogleGenAI({ apiKey: key });
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    let grounded = true;
    let res;
    try {
      res = await ai.models.generateContent({ model, contents: prompt, config: { tools: [{ googleSearch: {} }], temperature: 0.4 } });
    } catch (e) {
      // Free-tier keys often have no Google Search grounding quota (429). Fall back to model knowledge only.
      if (!String(e).includes("429") && !String(e).includes("RESOURCE_EXHAUSTED")) throw e;
      grounded = false;
      res = await ai.models.generateContent({ model, contents: prompt, config: { temperature: 0.4 } });
    }
    const text = (res.text ?? "").replace(/```json|```/g, "").trim();
    const json = text.slice(text.indexOf("["), text.lastIndexOf("]") + 1);
    const prospects: Prospect[] = JSON.parse(json);
    const sources = (res.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [])
      .map((c) => c.web)
      .filter((w): w is { uri: string; title?: string } => !!w?.uri)
      .slice(0, 12);
    return Response.json({ prospects, sources, mock: false, grounded });
  } catch (e) {
    console.error(e);
    return Response.json({ error: e instanceof Error ? e.message : "AI request failed" }, { status: 502 });
  }
}
