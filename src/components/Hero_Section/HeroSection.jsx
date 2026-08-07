"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import { heroContent } from "../../../data/hero";
import CTA from "@/components/ui/CTA";

const imageTransition = {
  duration: 1.05,
  ease: [0.22, 1, 0.36, 1],
};

const contentVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.82,
      staggerChildren: 0.11,
    },
  },
};

const contentItemVariants = {
  hidden: { opacity: 0, x: -18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate min-h-[calc(100svh-4.75rem)] overflow-hidden bg-foreground md:min-h-[calc(100svh-5.5rem)]"
    >
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { opacity: 0, x: 34, scale: 1.015 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : imageTransition}
      >
        <Image
          src={heroContent.image.src}
          alt={heroContent.image.alt}
          fill
          preload
          sizes="100vw"
          quality={90}
          className="object-cover object-[68%_center] md:object-center"
        />

        <div
          className="absolute inset-0 bg-foreground/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-foreground/75 via-foreground/35 to-transparent md:from-foreground/70 md:via-foreground/20"
          aria-hidden="true"
        />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.75rem)] w-full max-w-[80rem] items-end px-6 py-12 sm:px-10 sm:py-16 md:min-h-[calc(100svh-5.5rem)] md:items-center lg:px-16 xl:px-20">
        <motion.div
          className="w-full max-w-xl text-surface"
          variants={contentVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.p
            variants={contentItemVariants}
            className="mb-5 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-surface/80 sm:mb-6 sm:text-xs"
          >
            {heroContent.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={contentItemVariants}
            className="max-w-[11ch] text-[clamp(3rem,9vw,5.75rem)] font-normal leading-[0.94] tracking-[-0.045em] text-balance"
          >
            {heroContent.title}
          </motion.h1>

          <motion.p
            variants={contentItemVariants}
            className="mt-6 max-w-md text-sm leading-7 text-surface/85 sm:mt-7 sm:text-base sm:leading-8"
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            variants={contentItemVariants}
            className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
          >
            {heroContent.actions.map((action) => (
              <CTA
                key={action.href}
                href={action.href}
                variant={action.variant}
                className="sm:w-auto"
              >
                {action.label}
              </CTA>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
