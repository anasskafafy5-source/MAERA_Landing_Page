"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const itemVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const imageVariants = {
  hidden: ({ imageDirection }) => ({
    opacity: 0,
    scale: 1.025,
    "--ingredient-mobile-shift": "16px",
    "--ingredient-desktop-shift": `${imageDirection}px`,
  }),
  visible: {
    opacity: 1,
    scale: 1,
    "--ingredient-mobile-shift": "0px",
    "--ingredient-desktop-shift": "0px",
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const textVariants = {
  hidden: ({ textDirection }) => ({
    opacity: 0,
    "--ingredient-mobile-shift": "16px",
    "--ingredient-desktop-shift": `${textDirection}px`,
  }),
  visible: {
    opacity: 1,
    "--ingredient-mobile-shift": "0px",
    "--ingredient-desktop-shift": "0px",
    transition: {
      duration: 0.78,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function IngredientItem({ ingredient, index }) {
  const reduceMotion = Boolean(useReducedMotion());
  const reverse = index === 1;
  const directions = {
    imageDirection: reverse ? -38 : 38,
    textDirection: reverse ? 38 : -38,
  };

  return (
    <motion.article
      id={`ingredient-${ingredient.id}`}
      className="grid grid-cols-1 gap-y-9 lg:grid-cols-12 lg:items-center lg:gap-x-8"
      variants={itemVariants}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
    >
      <motion.div
        className={`relative aspect-[3/2] w-full overflow-hidden rounded-[2px] bg-surface translate-y-[var(--ingredient-mobile-shift)] lg:row-start-1 lg:translate-x-[var(--ingredient-desktop-shift)] lg:translate-y-0 ${
          reverse
            ? "lg:col-span-7 lg:col-start-1"
            : "lg:col-span-7 lg:col-start-6"
        }`}
        custom={directions}
        variants={imageVariants}
      >
        <Image
          src={ingredient.image}
          alt={ingredient.imageAlt}
          fill
          sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1279px) 55vw, 42rem"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        className={`max-w-md translate-y-[var(--ingredient-mobile-shift)] lg:row-start-1 lg:translate-x-[var(--ingredient-desktop-shift)] lg:translate-y-0 ${
          reverse
            ? "lg:col-span-4 lg:col-start-9 lg:justify-self-end"
            : "lg:col-span-4 lg:col-start-1"
        }`}
        custom={directions}
        variants={textVariants}
      >
        <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-foreground-muted">
          Ingredient {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-5 text-[clamp(2.75rem,6vw,5rem)] font-normal leading-none tracking-[-0.04em]">
          {ingredient.name}
        </h3>
        <p className="mt-5 text-sm font-medium tracking-[0.08em] text-foreground">
          {ingredient.descriptor}
        </p>
        <p className="mt-5 text-sm leading-7 text-foreground-muted sm:text-base sm:leading-8">
          {ingredient.description}
        </p>
      </motion.div>
    </motion.article>
  );
}
