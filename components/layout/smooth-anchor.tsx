"use client";

import { useEffect } from "react";

const OFFSET = 80; // matches html { scroll-padding-top: 5rem }

/**
 * Smooth in-page navigation that lands accurately.
 *
 * Sections below the fold use `content-visibility: auto`, so their height is
 * an estimate until they render. A plain smooth scroll computes its target up
 * front and can end short once the sections it passes render at full height.
 * This handler scrolls, waits for scrolling to settle, and corrects any drift.
 */
export function SmoothAnchor() {
  useEffect(() => {
    let run = 0;

    function scrollToTarget(el: HTMLElement, attempt: number, id: number) {
      if (id !== run) return; // a newer navigation took over
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = el.getBoundingClientRect().top + window.scrollY - (el.id === "home" ? 0 : OFFSET);
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });

      // Wait until the scroll position stops changing, then verify.
      let last = -1;
      let still = 0;
      const timer = window.setInterval(() => {
        if (id !== run) return window.clearInterval(timer);
        const y = window.scrollY;
        still = y === last ? still + 1 : 0;
        last = y;
        if (still < 2) return;
        window.clearInterval(timer);
        const drift = el.getBoundingClientRect().top - (el.id === "home" ? 0 : OFFSET);
        if (Math.abs(drift) > 4 && attempt < 4) scrollToTarget(el, attempt + 1, id);
      }, 120);
    }

    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const hash = link.getAttribute("href")!;
      const el = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (!el) return;
      e.preventDefault();
      history.pushState(null, "", hash);
      const id = ++run;
      // Let any closing overlay (mobile menu) release its scroll lock first.
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToTarget(el, 0, id)));
      if (el.id === "main") el.focus({ preventScroll: true });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
