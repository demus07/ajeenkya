"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { contact, reviewAvatars } from "@/content/site";
import { EASE } from "../motion";
import { ArrowLink, Button, Container } from "../ui";

// Full-viewport opener. The photo fades in over white, the copy follows in a stagger,
// and the whole block drifts down at 30% of scroll speed while the page slides over it.
export function Hero() {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  // Don't hold the intro hostage to a slow image
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(t);
  }, []);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 300]);

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20, filter: "blur(10px)" },
    animate: loaded || reduce ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 0.9, ease: EASE, delay: 0.15 + i * 0.12 },
  });

  return (
    <section className="relative h-svh min-h-[640px] overflow-hidden bg-white">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Image
            src="/images/home/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
            onLoad={() => setLoaded(true)}
          />
        </motion.div>

        <Container className="relative flex h-full flex-col justify-center pb-7 pt-[14px] text-white">
          <h1 className="t-display max-w-[560px]">
            <motion.span className="block" {...item(0)}>
              Push Your
            </motion.span>
            <motion.span className="block" {...item(0.5)}>
              Limits with Us
            </motion.span>
          </h1>
          <motion.p className="mt-7 max-w-[225px] md:max-w-[500px]" {...item(1)}>
            Build strength, discipline, and real results with personalized coaching designed around
            your lifestyle and goals.
          </motion.p>
          <div className="mt-8 flex items-center gap-4">
            <motion.div {...item(2)}>
              <Button href="/contact">Start coaching</Button>
            </motion.div>
            <motion.div {...item(3)}>
              <ArrowLink href="/#service">View programs</ArrowLink>
            </motion.div>
          </div>
          <motion.a
            href={contact.reviewsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 block w-fit"
            {...item(4)}
          >
            <span className="flex">
              {reviewAvatars.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                  style={{ marginLeft: i ? -7 : 1 }}
                />
              ))}
            </span>
            <span className="mt-2.5 block">250+ reviews</span>
          </motion.a>
        </Container>
      </motion.div>
    </section>
  );
}
