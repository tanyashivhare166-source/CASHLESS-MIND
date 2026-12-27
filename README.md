# Cashless Mind

Independent student research prototype exploring Cash vs UPI spending using a simulated ₹200 canteen challenge. No real payments or bank details.

[Hosted demo](https://cashless-mind-lab.willedlapis128.chatgpt.site) (ChatGPT sign-in may be required).

This repository contains the original Next.js/Supabase prototype, not the identical source of the hosted D1 deployment.

## Run locally
1. Install Node.js 22 LTS or newer.
2. Run `npm install`.
3. Create a Supabase project and run `schema.sql` in its SQL editor.
4. Copy `.env.example` to `.env.local` and configure the project URL, server-only service role key, and a long random researcher access key. Never commit these secrets.
5. Run `npm run dev` and open http://localhost:3000.

## Research
Anonymous responses, randomized payment instructions, optional survey, aggregate dashboard and separate budget lab. For authorized CSV exports, install pandas and scipy and run `python analysis/analyze.py responses.csv`. Delete raw research rows and exports after the workshop; share only group summaries.

## Limitations
Browser randomization does not guarantee equal group sizes or prevent repeat participation. Researcher access uses a shared key, not Supabase Auth. Before public research deployment, add rate limiting, stronger authentication, server-side assignment and tests. The original prototype has not been independently build-tested. No affiliation with Paytm.
