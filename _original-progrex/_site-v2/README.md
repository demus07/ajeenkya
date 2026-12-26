# Coach Ajeenkya

One-page site for Ajeenkya Patwardhan's online coaching. Next.js, Tailwind 4, Motion.
The layout grew out of the Progrex reference he picked. The look is his own, taken from the Beyond the Physique posters.
The untouched reference is in `_original-progrex/`, and the first black and white version of this site is in
`_original-progrex/_site-v1/`.

```bash
npm install
npm run dev
```

## The brief, in one line

"Its about them then me." Clients first (hero, results, videos, reviews), then the offer, then the coach.

## What makes it his

- **Colours:** navy `#12192b`, orange `#d67708`, paper `#f5f5f0`, sampled from the posters. Tokens are at the top of `app/globals.css`.
- **Type:** Bebas Neue for headlines and numbers (same tall caps as the posters), Geist for reading.
- **Poster details:** "01 // RESULTS" labels, the slanted tag, the brush underline.
- **16 weeks:** his minimum commitment. 16 bars fill on the opening screen, then again along the nav as you scroll.
- **"Aaj ki mazdoori ho gayi."** His line for a finished session. Opens the site, and gets stamped at the bottom.

The opening screen shows once per visit, can be skipped with any click, key or scroll, and is off for reduced motion.
To remove it, delete `<Intro />` in `app/layout.tsx` and set `--intro: 0s` in `app/globals.css`.

## Adding things

**Before/after photos.** Drop them into `public/images/transformations/`, named `Client Name - what changed.jpg`
(for example `Khushi Sharma - 10 kg in 6 months.jpg`). Square, side by side works best. They appear right under
the Results headline, nine at first with a "Show all" button. Redeploy to publish.

**Testimonial videos.** Drop the compressed file into `public/videos/` with its original name
(for example `VID-20261211-WA0031.mp4`). The card then autoplays on mute and opens with sound on tap.
Until the file is there, the card plays the video from Drive.

Compress with: `ffmpeg -i in.mp4 -vf scale=540:-2 -c:v libx264 -crf 27 -preset slow -c:a aac -b:a 96k -movflags +faststart out.mp4`

**Everything else** (copy, prices, FAQ, links) is in `content/site.ts`, with a note on where each fact came from.

## Still needed before launch

- Calendly link, WhatsApp number, Instagram and X links: `contact` in `content/site.ts`
- `NEXT_PUBLIC_SITE_URL` set to the real domain
- Before/after photos

## Keep off the site

Refunds, discounts, and how many active clients follow through. He asked for these to stay private.
