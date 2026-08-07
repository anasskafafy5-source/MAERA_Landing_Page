"use client";

import { motion, useReducedMotion } from "motion/react";

import { contactDetails } from "../../../data/contact";

export default function ContactInfo() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <motion.address
      className="mt-16 grid grid-cols-1 gap-x-8 gap-y-9 not-italic sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: reduceMotion ? 0 : 0.72,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {contactDetails.map((detail) => {
        const content = detail.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ));

        return (
          <div key={detail.label}>
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-foreground-muted">
              {detail.label}
            </p>
            {detail.href ? (
              <a
                href={detail.href}
                target={detail.external ? "_blank" : undefined}
                rel={detail.external ? "noreferrer" : undefined}
                className="mt-3 inline-block text-sm leading-7 text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base"
              >
                {content}
              </a>
            ) : (
              <p className="mt-3 text-sm leading-7 text-foreground sm:text-base">
                {content}
              </p>
            )}
          </div>
        );
      })}
    </motion.address>
  );
}
