import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./Icons";
import { cx } from "./ui";

// Photo tile + title card. On desktop hover the arrow turns and the tagline slides open.
export function ServiceCard({
  href,
  title,
  tagline,
  image,
  wide = false,
}: {
  href: string;
  title: string;
  tagline: string;
  image: string;
  wide?: boolean;
}) {
  return (
    <Link href={href} className="group flex flex-col gap-2">
      <div className="relative h-[300px] overflow-hidden rounded-lg md:h-[370px]">
        <Image
          src={image}
          alt=""
          fill
          sizes={wide ? "(min-width: 1200px) 1128px, 100vw" : "(min-width: 1200px) 371px, (min-width: 810px) 33vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
        />
        <span className="absolute right-[10px] top-[9px] flex size-11 items-center justify-center text-white">
          <ArrowUpRight
            className="size-6 transition-transform duration-500 ease-out-quint lg:group-hover:rotate-45"
            strokeWidth={2.4}
          />
        </span>
      </div>
      <div className="rounded-lg bg-white p-6">
        <p className="t-lead">{title}</p>
        <div
          className={cx(
            "grid transition-[grid-template-rows] duration-500 ease-out-quint",
            "grid-rows-[1fr] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]",
          )}
        >
          <p className="overflow-hidden text-muted">
            <span className="block pt-2">{tagline}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
