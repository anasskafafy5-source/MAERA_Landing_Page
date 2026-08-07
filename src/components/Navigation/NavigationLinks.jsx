"use client";

import { motion } from "motion/react";

import { navigationItems } from "../../../data/navigation";

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.18,
      staggerChildren: 0.07,
    },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: 10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function NavigationLinks({
  mobile = false,
  reduceMotion = false,
  onNavigate,
}) {
  return (
    <motion.ul
      className={
        mobile
          ? "flex w-full flex-col items-start gap-2"
          : "hidden items-center gap-8 md:flex lg:gap-12"
      }
      variants={listVariants}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
    >
      {navigationItems.map((item) => (
        <motion.li key={item.href} variants={linkVariants}>
          <a
            href={item.href}
            onClick={onNavigate}
            className={
              mobile
                ? "block py-3 font-serif text-xl font-normal leading-snug tracking-[0.01em] text-foreground transition-colors duration-300 hover:text-foreground-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-2xl"
                : "relative py-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-foreground-muted transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-foreground hover:after:origin-left hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            }
          >
            {item.label}
          </a>
        </motion.li>
      ))}
    </motion.ul>
  );
}
