"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const productVariants = {
  hidden: ({ direction }) => ({
    "--collection-mobile-shift": "24px",
    "--collection-desktop-shift": `${direction}px`,
  }),
  visible: {
    "--collection-mobile-shift": "0px",
    "--collection-desktop-shift": "0px",
    transition: {
      duration: 0.82,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.12,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 1.015 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const informationVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function CollectionProduct({ product, index }) {
  const reduceMotion = Boolean(useReducedMotion());
  const direction = index % 2 === 0 ? -36 : 36;
  const offsetClass = index % 2 === 1 ? "md:mt-24 lg:mt-36" : "";

  return (
    <motion.article
      id={`fragrance-${product.id}`}
      className={`translate-y-[var(--collection-mobile-shift)] md:translate-x-[var(--collection-desktop-shift)] md:translate-y-0 ${offsetClass}`}
      custom={{ direction }}
      variants={productVariants}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      <motion.div
        className="group/image relative aspect-[1122/1402] w-full overflow-hidden rounded-[2px] bg-background-secondary"
        variants={imageVariants}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1279px) calc(50vw - 5rem), 32rem"
          className={`object-cover transition-transform duration-700 ease-out ${
            reduceMotion ? "" : "md:group-hover/image:scale-[1.02]"
          }`}
        />
      </motion.div>

      <motion.div className="mt-7 sm:mt-8" variants={informationVariants}>
        <div className="flex min-h-5 items-center justify-between gap-6 border-t border-border pt-5">
          <p className="text-[0.65rem] font-medium tracking-[0.24em] text-foreground-muted">
            {product.number}
          </p>
          {product.label && (
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-foreground-muted">
              {product.label}
            </p>
          )}
        </div>

        <h3 className="mt-5 text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-none tracking-[-0.04em]">
          {product.name}
        </h3>
        <p className="mt-5 text-[0.68rem] font-medium uppercase leading-5 tracking-[0.16em] text-foreground-muted">
          {product.notes.join(" · ")}
        </p>
        <p className="mt-5 max-w-md text-sm leading-7 text-foreground-muted sm:text-base sm:leading-8">
          {product.description}
        </p>
      </motion.div>
    </motion.article>
  );
}
