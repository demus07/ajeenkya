# Coach Ajeenkya

One-page site for Ajeenkya Patwardhan's online coaching. Next.js, Tailwind 4, Motion.
Design language comes from the Progrex reference he picked. The untouched reference is in `_original-progrex/`.

```bash
npm install
npm run dev
```

## The brief, in one line

"Its about them then me." Clients first (hero, results, videos, reviews), then the offer, then the coach.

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
