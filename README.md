# Pilates studio – free trial landing page

Next.js (App Router) + Tailwind CSS v4. Single landing page, design based on the Tallspring Framer template
(cream/brown palette, Clash Display + General Sans).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All copy, contact details, address, map, testimonials and FAQs live in **`src/content/site.ts`**.
Search for `TODO` and replace placeholders with your real studio details.

- **Photos**: currently loaded from the template's CDN as placeholders. Put your own photos in `/public`
  (e.g. `/public/hero.jpg`), use `"/hero.jpg"` in `site.ts`, then remove `remotePatterns` from `next.config.ts`.
- **Testimonials**: replace with real client reviews and photos (with permission).
- **Map**: in Google Maps → Share → Embed a map → copy the `src` URL into `site.mapEmbed`.

## Form submissions

Both forms (hero + final CTA) post to the server action in `src/app/actions.ts`, which validates
name / Indian mobile number / age group. Set `LEAD_WEBHOOK_URL` in `.env.local` to forward each lead as JSON
(Google Apps Script → Sheets, Zapier, Make, a CRM…). Without it, leads are only logged to the server console.

## Structure

`src/components/sections.tsx` – Hero, Why Pilates, Who can join, Why choose us, First session,
Testimonials, FAQs, Final CTA, Location, Footer · `TrialForm.tsx` · `Header.tsx`
