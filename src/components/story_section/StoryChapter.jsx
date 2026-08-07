"use client";

import Image from "next/image";
import { motion, useTransform } from "motion/react";

import { StoryNode } from "./StoryTimeline";

const revealTransition = {
  duration: 0.85,
  ease: [0.22, 1, 0.36, 1],
};

const stickyChapterRanges = [
  [0, 0.04, 0.27, 0.39],
  [0.27, 0.38, 0.61, 0.73],
  [0.61, 0.72, 0.96, 1],
];

const stickyChapterPositions = [
  "inset-x-0 top-0 h-1/2",
  "inset-0",
  "inset-x-0 bottom-0 h-1/2",
];

export default function StoryChapter({
  chapter,
  index,
  progress,
  reduceMotion,
  sticky = false,
}) {
  const reverse = index === 1;
  const textDirection = reverse ? 38 : -38;
  const imageDirection = reverse ? -38 : 38;

  const opacityValues = index === 2 ? [0, 1, 1, 1] : [0, 1, 1, 0];
  const opacity = useTransform(
    progress,
    stickyChapterRanges[index],
    opacityValues,
  );
  const textX = useTransform(
    progress,
    stickyChapterRanges[index],
    reduceMotion ? [0, 0, 0, 0] : [textDirection, 0, 0, -textDirection * 0.3],
  );
  const imageX = useTransform(
    progress,
    stickyChapterRanges[index],
    reduceMotion
      ? [0, 0, 0, 0]
      : [imageDirection, 0, 0, -imageDirection * 0.3],
  );
  const imageScale = useTransform(
    progress,
    stickyChapterRanges[index],
    reduceMotion ? [1, 1, 1, 1] : [0.99, 1, 1, 0.995],
  );

  if (sticky) {
    return (
      <motion.article
        id={`story-${chapter.id}`}
        className={`absolute grid grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] items-center gap-x-8 py-8 ${stickyChapterPositions[index]}`}
        style={{ opacity }}
      >
        <motion.div
          className={`relative aspect-[3/2] w-full overflow-hidden rounded-[2px] bg-background-secondary will-change-transform ${
            reverse ? "col-start-1 row-start-1" : "col-start-3 row-start-1"
          }`}
          style={{ x: imageX, scale: imageScale }}
        >
          <Image
            src={chapter.image}
            alt={chapter.imageAlt}
            fill
            sizes="(max-width: 1279px) 42vw, 32rem"
            className="object-cover"
          />
        </motion.div>

        <motion.div
          className={`max-w-md will-change-transform ${
            reverse
              ? "col-start-3 row-start-1 justify-self-start"
              : "col-start-1 row-start-1 justify-self-end text-right"
          }`}
          style={{ x: textX }}
        >
          <h3 className="text-[clamp(2.25rem,5vw,4rem)] font-normal leading-none tracking-[-0.035em]">
            <span className="sr-only">{chapter.chapter}: </span>
            {chapter.title}
          </h3>
          <p className="mt-5 text-base leading-8 text-foreground-muted">
            {chapter.description}
          </p>
        </motion.div>
      </motion.article>
    );
  }

  return (
    <article
      id={`story-${chapter.id}`}
      className="relative grid grid-cols-1 gap-y-7 py-12 pl-16 md:min-h-[42rem] md:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] md:items-center md:gap-x-8 md:gap-y-0 md:py-20 md:pl-0"
    >
      <StoryNode
        index={index}
        chapter={chapter.chapter}
        progress={progress}
        reduceMotion={reduceMotion}
      />

      <p
        aria-hidden="true"
        className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-foreground-muted md:hidden"
      >
        {chapter.chapter}
      </p>

      <motion.div
        className={`relative aspect-[3/2] w-full overflow-hidden rounded-[2px] bg-background-secondary ${
          reverse ? "md:col-start-1 md:row-start-1" : "md:col-start-3 md:row-start-1"
        }`}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, x: imageDirection, scale: 0.985 }
        }
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={reduceMotion ? { duration: 0 } : revealTransition}
      >
        <Image
          src={chapter.image}
          alt={chapter.imageAlt}
          fill
          sizes="(max-width: 767px) calc(100vw - 5.5rem), (max-width: 1279px) 42vw, 32rem"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        className={`max-w-md ${
          reverse
            ? "md:col-start-3 md:row-start-1 md:justify-self-start"
            : "md:col-start-1 md:row-start-1 md:justify-self-end md:text-right"
        }`}
        initial={
          reduceMotion ? false : { opacity: 0, x: textDirection }
        }
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={reduceMotion ? { duration: 0 } : revealTransition}
      >
        <h3 className="text-[clamp(2.25rem,5vw,4rem)] font-normal leading-none tracking-[-0.035em]">
          <span className="sr-only">{chapter.chapter}: </span>
          {chapter.title}
        </h3>
        <p className="mt-5 text-sm leading-7 text-foreground-muted sm:text-base sm:leading-8">
          {chapter.description}
        </p>
      </motion.div>
    </article>
  );
}
