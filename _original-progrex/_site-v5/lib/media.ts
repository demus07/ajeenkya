import fs from "node:fs";
import path from "node:path";

const pub = path.join(process.cwd(), "public");

export type Transformation = { src: string; name: string; caption: string };

// Every image in public/images/transformations shows up on the page.
// Name the file "Client Name - what changed.jpg", e.g. "Khushi Sharma - 10 kg in 6 months.jpg".
export function listTransformations(): Transformation[] {
  const dir = path.join(pub, "images", "transformations");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort()
    .map((f) => {
      const [name, ...rest] = f.replace(/\.[^.]+$/, "").split(" - ");
      return {
        src: `/images/transformations/${encodeURIComponent(f)}`,
        name: name.trim(),
        caption: rest.join(" - ").trim(),
      };
    });
}

// Compressed testimonial video, if it has been added to public/videos
export function localVideo(file: string): string | null {
  return fs.existsSync(path.join(pub, "videos", `${file}.mp4`)) ? `/videos/${file}.mp4` : null;
}
