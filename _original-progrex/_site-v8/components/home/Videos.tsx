import { videos } from "@/content/site";
import { localVideo } from "@/lib/media";
import { VideoRow } from "./VideoRow";

export function Videos() {
  return (
    <VideoRow
      items={videos.map((v) => ({
        id: v.file,
        poster: `/images/video-posters/${v.file}.jpg`,
        src: localVideo(v.file),
        loop: localVideo(`loops/${v.file}`),
        length: v.length,
        embed: `https://drive.google.com/file/d/${v.drive}/preview`,
      }))}
    />
  );
}
