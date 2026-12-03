# Amy Foundation – Sponsor CRM (demo)

Next.js 16 app in Amy Foundation's brand (green `#6CC24A`, black, Mukta Malar, logo from amyfoundation.co.za).

## Run
    npm install
    npm run dev   # http://localhost:3000

Login: `kevin@amy.demo`, `thandi@amy.demo` or `pieter@amy.demo`. The password is `DEMO_PASSWORD` in `.env.local` (default `amy-demo`).

## Modules
- **Dashboard**: pipeline value, SA vs international split (target above 30%), monthly goal, hottest leads.
- **Leads pipeline**: drag-and-drop Kanban with a lead drawer (owner, value, programme, activity log).
- **AI Prospect Finder**: Gemini plus Google Search grounding finds real companies, trusts and philanthropists, scores fit, and drafts outreach emails.
- **Donor engagement**: monthly goal bar, Cape Town Cycle Tour scoreboard, and 3/6/12-month thank-you badges.

## AI
Put a free key from https://aistudio.google.com in `.env.local` as `GEMINI_API_KEY`. Model defaults to `gemini-3.5-flash-lite` (set `GEMINI_MODEL` to change it). Without a key the finder returns demo results. If the key has no Google Search grounding quota (free tier), it falls back to the model's own knowledge and shows a warning.

## Limitations
All data is fictional mock data (`src/lib/data.ts`). Edits are saved in browser localStorage. Auth is cookie-based and only suitable for a demo. Move to a real database and auth before real donor data goes in.
