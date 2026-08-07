"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import Logo from "@/components/ui/Logo";

import MobileMenu from "./MobileMenu";
import NavigationLinks from "./NavigationLinks";

const navigationVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null); // ??
  const restoreFocusRef = useRef(false); // ??

  // the function of closing the menu
  const closeMenu = useCallback((restoreFocus = true) => {
    restoreFocusRef.current = restoreFocus;
    setIsOpen(false);
  }, []);

  // focus on menu buttom after closing the sidebar
  const handleExitComplete = useCallback(() => {
    if (restoreFocusRef.current && menuButtonRef.current) {
      menuButtonRef.current.focus();
    }
    restoreFocusRef.current = false;
  }, []);

  // changing the queries
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 48rem)");

    function handleDesktopChange(event) {
      if (event.matches) closeMenu(false);
    }

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () =>
      desktopQuery.removeEventListener("change", handleDesktopChange);
  }, [closeMenu]);

  // accessebilty for the keyboard on the phone query
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    function handleEscape(event) {
      if (event.key === "Escape") closeMenu(true);
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [closeMenu, isOpen]);

  function openMenu() {
    restoreFocusRef.current = false;
    setIsOpen(true);
  }

  return (
    <>
      <motion.header
        // sticky like focus but bec the animation
        className="sticky inset-x-0 top-0 z-50 shrink-0 border-b border-border/70 bg-background/90 backdrop-blur-[6px]"
        variants={navigationVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
      >
        {/*  for the logo */}
        <div className="mx-auto flex h-[4.75rem] w-full max-w-[80rem] items-center justify-between px-6 sm:px-10 md:h-[5.5rem] lg:px-16 xl:px-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.1 }}
          >
            <Logo />
          </motion.div>

          {/* the nav links */}
          <nav aria-label="Priary navigation">
            <NavigationLinks reduceMotion={reduceMotion} />
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label="Open navigation menu"
            onClick={openMenu}
            className="flex size-11 flex-col items-center justify-center gap-[5px] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            <span className="h-px w-6 bg-current" aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={isOpen}
        reduceMotion={reduceMotion}
        drawerRef={drawerRef}
        closeButtonRef={closeButtonRef}
        onClose={closeMenu}
        onNavigate={() => closeMenu(false)}
        onExitComplete={handleExitComplete}
      />
    </>
  );
}
