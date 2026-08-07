"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll } from "motion/react";

import { storyChapters } from "../../../data/story";
import StoryChapter from "./StoryChapter";
import StorySectionHeader from "./StorySectionHeader";
import StoryTimeline from "./StoryTimeline";

export default function StorySection() {
  const chaptersRef = useRef(null);
  const reduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: chaptersRef,
    offset: ["start 70%", "end 35%"],
  });

  return (
    <section
      id="brand-story"
      aria-labelledby="story-heading"
      className="overflow-clip bg-background py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-10 lg:px-16 xl:px-20">
        <StorySectionHeader />

        <div ref={chaptersRef} className="relative mt-20 sm:mt-28 lg:mt-36">
          <StoryTimeline
            progress={scrollYProgress}
            reduceMotion={reduceMotion}
          />

          {storyChapters.map((chapter, index) => (
            <StoryChapter
              key={chapter.id}
              chapter={chapter}
              index={index}
              progress={scrollYProgress}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
