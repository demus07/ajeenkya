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

## The look

- **Colours:** three looks (Cobalt, Volt, Titanium), each in dark and light. All values are at the top of `app/globals.css`.
  Visitors switch from the nav and the choice is remembered. A link can carry it: `/?look=volt&mode=light`.
- **When Ajeenkya picks one:** set `defaultLook` and turn `showLookPicker` off in `content/site.ts`. Dark/light stays.
- **Type:** Archivo throughout. Headlines use its widest, heaviest cut. The logo is the italic.
- **`.on-photo`** keeps a section dark in light mode, for sections that sit on a dark photo.
- **16 weeks:** his minimum commitment. 16 bars fill on the opening screen, then along the nav as you scroll.

The opening screen shows once per visit, can be skipped with any click, key or scroll, and is off for reduced motion.
To remove it, delete `<Intro />` in `app/layout.tsx` and set `--intro: 0s` in `app/globals.css`.

The start form at the end only writes a WhatsApp message. Nothing is stored.
Earlier versions are in `_original-progrex/` (`_site-v1`, `_site-v2`, `_site-v3`).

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
