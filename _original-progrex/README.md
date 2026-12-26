# Progrex

Next.js rebuild of the Progrex coaching template (progrex.framer.website).

```bash
npm install
npm run dev
```

- All copy, prices, testimonials and links live in `content/site.ts`.
- Images are in `public/images/` (downloaded from the original site).
- The booking embed on `/contact` uses `contact.calLink` in `content/site.ts`. It is set to Cal.com's public demo event, so swap in your own `username/event`.
- The contact form has no backend. Submitting opens the visitor's mail app addressed to `contact.email`.
