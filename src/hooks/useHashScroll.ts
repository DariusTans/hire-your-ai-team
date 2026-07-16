import { useEffect } from "react";

/**
 * Scrolls to the element matching the current URL hash (e.g. `/#free`).
 *
 * Runs once after mount — when a visitor lands via a deep link the target
 * section may not exist yet as the browser tries to jump, so we re-attempt on
 * the next frame — and again whenever the hash changes (e.g. clicking a nav
 * anchor without a full page reload).
 */
export function useHashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      const { hash } = window.location;
      if (!hash) return;

      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // Defer to the next frame so the section has rendered before we scroll.
    const raf = requestAnimationFrame(scrollToHash);
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);
}
