"use client";

import { motion, useTransform } from "motion/react";

const branchPath =
  "M40 0 C40 70 20 105 40 166 C60 235 60 270 40 333 C20 400 20 440 40 500 C60 560 60 600 40 666 C20 730 20 775 40 833 C60 900 40 950 40 1000";

const nodeStates = [
  {
    reached: [0, 0.06, 1],
    glow: [0, 0.06, 0.28, 0.38],
    glowValues: [0, 1, 1, 0],
  },
  {
    reached: [0.42, 0.5, 1],
    glow: [0.42, 0.5, 0.66, 0.76],
    glowValues: [0, 1, 1, 0],
  },
  {
    reached: [0.82, 0.9, 1],
    glow: [0.82, 0.9, 1],
    glowValues: [0, 1, 1],
  },
];

const stickyNodeStates = [
  {
    reached: [0, 0.02, 1],
    glow: [0, 0.02, 0.28, 0.39],
    glowValues: [0, 1, 1, 0],
  },
  {
    reached: [0.28, 0.36, 1],
    glow: [0.28, 0.36, 0.62, 0.73],
    glowValues: [0, 1, 1, 0],
  },
  {
    reached: [0.62, 0.7, 1],
    glow: [0.62, 0.7, 1],
    glowValues: [0, 1, 1],
  },
];

const stickyNodePositions = ["top-1/4", "top-1/2", "top-3/4"];

export default function StoryTimeline({
  progress,
  reduceMotion,
  chapters = [],
  sticky = false,
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 w-12 md:left-1/2 md:w-20 md:-translate-x-1/2 ${
        sticky ? "left-1/2 -translate-x-1/2" : "left-0"
      }`}
    >
      <svg
        viewBox="0 0 80 1000"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <path
          d={branchPath}
          fill="none"
          stroke="var(--border)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
        <motion.path
          d={branchPath}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: reduceMotion ? 1 : progress }}
        />
      </svg>

      {sticky &&
        chapters.map((chapter, index) => (
          <StoryNode
            key={chapter.id}
            index={index}
            chapter={chapter.chapter}
            progress={progress}
            reduceMotion={reduceMotion}
            sticky
          />
        ))}
    </div>
  );
}

export function StoryNode({
  index,
  chapter,
  progress,
  reduceMotion,
  sticky = false,
}) {
  const state = sticky ? stickyNodeStates[index] : nodeStates[index];
  const reachedOpacity = useTransform(
    progress,
    state.reached,
    reduceMotion ? [1, 1, 1] : [0, 1, 1],
  );
  const glowOpacity = useTransform(
    progress,
    state.glow,
    reduceMotion ? state.glowValues.map(() => 0) : state.glowValues,
  );
  const glowScale = useTransform(glowOpacity, [0, 1], [0.9, 1]);

  return (
    <div
      className={`absolute z-20 ${
        sticky
          ? `left-1/2 -translate-x-1/2 -translate-y-1/2 ${stickyNodePositions[index]}`
          : "left-2 top-12 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
      }`}
    >
      <div className="relative flex size-8 items-center justify-center rounded-full border border-border bg-surface md:size-10">
        <motion.span
          className="absolute -inset-2 rounded-full bg-accent/15"
          style={{ opacity: glowOpacity, scale: glowScale }}
        />
        <motion.span
          className="absolute inset-0 rounded-full border border-accent"
          style={{ opacity: reachedOpacity }}
        />
        <motion.span
          className="absolute inset-[3px] rounded-full bg-accent"
          style={{ opacity: reachedOpacity }}
        />
        <svg
          viewBox="0 0 20 20"
          className="relative size-4 text-foreground md:size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        >
          <path d="M10 16C10 11.8 9.2 8.4 6.2 4.5" />
          <path d="M8.2 7.3C5.9 7.2 4.4 6 3.7 4.2C5.9 4.1 7.5 5.1 8.2 7.3Z" />
          <path d="M9.7 11.1C12.1 10.4 13.5 8.9 13.8 6.8C11.6 7.1 10.2 8.5 9.7 11.1Z" />
        </svg>
      </div>
      <span className="absolute left-1/2 top-full mt-4 hidden -translate-x-1/2 whitespace-nowrap text-[0.6rem] font-medium uppercase tracking-[0.2em] text-foreground-muted md:block">
        {chapter}
      </span>
    </div>
  );
}
