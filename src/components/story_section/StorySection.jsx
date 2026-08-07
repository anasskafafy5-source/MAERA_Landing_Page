"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll } from "motion/react";

import { storyChapters } from "../../../data/story";
import StoryChapter from "./StoryChapter";
import StorySectionHeader from "./StorySectionHeader";
import StoryTimeline from "./StoryTimeline";

export default function StorySection() {
  const mobileChaptersRef = useRef(null);
  const desktopScrollRef = useRef(null);
  const reduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileChaptersRef,
    offset: ["start 70%", "end 35%"],
  });
  const { scrollYProgress: desktopProgress } = useScroll({
    target: desktopScrollRef,
    offset: ["start 88px", "end end"],
  });

  return (
    <section
      id="brand-story"
      aria-labelledby="story-heading"
      className="overflow-clip bg-background py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-10 lg:px-16 xl:px-20">
        <StorySectionHeader />

        <div
          ref={mobileChaptersRef}
          className="relative mt-20 sm:mt-28 lg:hidden"
        >
          <StoryTimeline progress={mobileProgress} reduceMotion={reduceMotion} />

          {storyChapters.map((chapter, index) => (
            <StoryChapter
              key={chapter.id}
              chapter={chapter}
              index={index}
              progress={mobileProgress}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <div
          ref={desktopScrollRef}
          className="relative mt-36 hidden h-[280svh] lg:block"
        >
          <div className="sticky top-[5.5rem] h-[calc(100svh-5.5rem)] overflow-hidden">
            <div className="relative h-full">
              <StoryTimeline
                progress={desktopProgress}
                reduceMotion={reduceMotion}
                chapters={storyChapters}
                sticky
              />

              {storyChapters.map((chapter, index) => (
                <StoryChapter
                  key={chapter.id}
                  chapter={chapter}
                  index={index}
                  progress={desktopProgress}
                  reduceMotion={reduceMotion}
                  sticky
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
