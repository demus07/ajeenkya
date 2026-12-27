# Coach Ajeenkya

One-page site for Ajeenkya Patwordhan's online coaching. Next.js, Tailwind 4, Motion.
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

- **Colours:** pine `#14231f`, eucalyptus `#a9cfc3`, off-white `#f3f5f1`. Gender neutral at his request, picked from the hoodie shot in his portfolio. Tokens are at the top of `app/globals.css`, with the earlier navy and orange noted there.
- **Type:** Bebas Neue for headlines and numbers (the tall caps from his posters), Geist for reading.
- **His quotes** sit between the transformations (`quotes` in `content/site.ts`).
- **16 weeks:** his minimum commitment. 16 bars fill on the opening screen, then again along the nav as you scroll.
- **"Walk the talk."** His motto. A section near the end, and the stamp in the footer.

The opening screen shows once per visit, can be skipped with any click, key or scroll, and is off for reduced motion.
To remove it, delete `<Intro />` in `app/layout.tsx` and set `--intro: 0s` in `app/globals.css`.

## Adding things

**Before/after photos.** Two ways:
1. Quick: drop the side-by-side photo into `public/images/transformations/`, named `Client Name - what changed.jpg`. It joins the wall.
2. As a story: add it to `stories` in `content/site.ts` with a result and a quote, and the photos to `public/images/stories/`.
   To promote someone already on the wall, move their line from `wall` to `stories`.

**His reels.** Add them to `reels` in `content/site.ts`.

**Testimonial videos.** Drop the compressed file into `public/videos/` with its original name
(for example `VID-20261211-WA0031.mp4`). The card then autoplays on mute and opens with sound on tap.
Until the file is there, the card plays the video from Drive.

Compress with: `ffmpeg -i in.mp4 -vf scale=540:-2 -c:v libx264 -crf 27 -preset slow -c:a aac -b:a 96k -movflags +faststart out.mp4`

**Everything else** (copy, prices, FAQ, links) is in `content/site.ts`, with a note on where each fact came from.

## Still needed before launch

- Calendly link: `contact` in `content/site.ts`. Until then "Book a free call" opens WhatsApp.
- Instagram and X links, and links to his reels
- `NEXT_PUBLIC_SITE_URL` set to the real domain
- Names for the three clients on the wall without one

## Keep off the site

Refunds, discounts, and how many active clients follow through. He asked for these to stay private.
