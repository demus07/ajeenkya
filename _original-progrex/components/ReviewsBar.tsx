import Image from "next/image";
import { reviewAvatars } from "@/content/site";
import { Button } from "./ui";

export function ReviewsBar() {
  return (
    <div className="flex flex-col gap-5 rounded-lg bg-white p-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3 md:pl-px">
        <span className="flex">
          {reviewAvatars.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
              style={{ marginLeft: i ? -7 : 0 }}
            />
          ))}
        </span>
        <span>250+ reviews</span>
      </div>
      <Button href="/contact" variant="dark" className="h-[60px] w-full md:w-[304px]">
        Start Now
      </Button>
    </div>
  );
}
