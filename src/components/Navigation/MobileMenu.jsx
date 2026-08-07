"use client";

import { AnimatePresence, motion } from "motion/react";

import Logo from "@/components/ui/Logo";

import NavigationLinks from "./NavigationLinks";

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({
  isOpen,
  reduceMotion,
  drawerRef,
  closeButtonRef,
  onClose,
  onNavigate,
  onExitComplete,
}) {
  function handleKeyDown(event) {
    if (event.key !== "Tab" || !drawerRef.current) return;

    const focusableElements = Array.from(
      drawerRef.current.querySelectorAll(focusableSelector),
    );

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  const duration = reduceMotion ? 0 : 0.42;

  return (
    // animatepresnce  for closing the sidebar
    <AnimatePresence onExitComplete={onExitComplete}>
      {isOpen && (
        <>

        {/* (the overlay) */}
          <motion.button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            className="fixed inset-0 z-[60] cursor-default bg-foreground/15 md:hidden"
            onClick={() => onClose(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          />

          {/* the main div */}
          <motion.div
            ref={drawerRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onKeyDown={handleKeyDown}
            className="fixed inset-y-0 right-0 z-[70] flex w-[85vw] max-w-sm flex-col border-l border-border bg-surface px-6 pb-8 pt-6 md:hidden sm:px-8 sm:pb-10 sm:pt-8"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="flex items-center justify-between border-b border-border pb-6"
              initial={reduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                delay: reduceMotion ? 0 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Logo onClick={onNavigate} priority={false} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onClose(true)}
                aria-label="Close navigation menu"
                className="flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="relative block size-5" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-px w-5 rotate-45 bg-current" />
                  <span className="absolute left-0 top-1/2 h-px w-5 -rotate-45 bg-current" />
                </span>
              </button>
            </motion.div>

            <nav
              aria-label="Mobile primary navigation"
              className="flex w-full flex-1 items-start pt-10 sm:pt-12"
            >
              <NavigationLinks
                mobile
                reduceMotion={reduceMotion}
                onNavigate={onNavigate}
              />
            </nav>

            <p className="w-full border-t border-border pt-5 text-xs leading-5 tracking-[0.08em] text-foreground-muted">
              Where memories become fragrance.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
