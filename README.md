# Cashless Mind

**The ₹200 Canteen Challenge** — a student FinTech and behavioural research platform for exploring how hypothetical cash and UPI payments relate to spending choices.

[Open the hosted website](https://cashless-mind-lab.willedlapis128.chatgpt.site) (private access; sign in with the owner's ChatGPT account).

## Features
- Random server-side Cash/UPI assignment
- Virtual canteen with ₹200 budget validation
- Anonymous optional survey
- Persistent research responses and group analytics
- CSV export of aggregate data
- Separate interactive Smart Budget Lab

## Technology
Next.js-compatible Vinext runtime, React 19, TypeScript, Tailwind CSS, Recharts, Zod, Drizzle ORM, Cloudflare D1 and Workers.

## Run locally
Requires Node.js 22.13+ and npm.

```bash
git clone https://github.com/tanyashivhare166-source/CASHLESS-MIND.git
cd CASHLESS-MIND
npm run install:ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_opposite_pyro.sql
npm start
```

Open the local URL printed by Wrangler. Apply the initial migration only once per local database. This repository includes the deployed application's source and migrations; the hosted project identity is intentionally omitted from the hosting manifest. Local and hosted databases are separate.

## Structure
- `app/`: frontend and study API
- `db/`: database schema and access
- `drizzle/`: database migration and metadata
- `worker/`: Cloudflare Worker runtime
- `components/`, `scripts/`, `lib/`: framework and UI support

## Research and privacy
All payments are hypothetical. No bank details, Paytm credentials, or real payments are collected. Only completed sessions count toward the dashboard. Random assignment does not guarantee equal group sizes or prevent repeat participation. Small samples and hypothetical choices cannot establish real-world spending effects. The budget lab does not record research data. Establish consent, retention and researcher access rules before making the hosted study public. Do not commit credentials, environment files, or real research data.

Independent student project; not affiliated with Paytm.
