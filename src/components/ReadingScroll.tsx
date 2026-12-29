"use client";

import { useEffect } from "react";

/** Share of the normal wheel distance the page moves after the walkthrough. */
const PACE = 0.5;
/** Top speed in pixels per second: a hard spin still leaves time to read. */
const TOP_SPEED = 900;
const STIFFNESS = 10;

/**
 * Home page only. After the walkthrough, normal scrolling feels like a sudden rush,
 * so the mouse wheel moves the page at a medium, eased pace. Keyboard, scrollbar and
 * links are untouched. Touch scrolling cannot be slowed, so phones settle on each
 * section instead (see .reading-scroll in globals.css).
 */
export default function ReadingScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const hero = document.getElementById("walkthrough");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("reading-scroll");

    let target = 0;
    let position = 0;
    let speed = 0;
    let last = 0;
    let raf = 0;

    const heroEnd = () => hero.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      speed = 0;
    };

    const tick = (now: number) => {
      // Something else moved the page (keyboard, link, scrollbar): let it win.
      if (Math.abs(window.scrollY - position) > 2) return stop();
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      speed += (STIFFNESS * STIFFNESS * (target - position) - 2 * STIFFNESS * speed) * dt;
      speed = Math.max(-TOP_SPEED, Math.min(TOP_SPEED, speed));
      position += speed * dt;
      const settled = Math.abs(target - position) < 0.5 && Math.abs(speed) < 10;
      if (settled) position = target;
      window.scrollTo({ top: position, behavior: "instant" });
      if (settled) stop();
      else raf = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
      const start = heroEnd();
      const from = raf ? target : window.scrollY;
      if (from < start || (from <= start && e.deltaY < 0)) return stop();
      e.preventDefault();
      // Firefox counts lines, the others count pixels.
      const pixels = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      const end = root.scrollHeight - window.innerHeight;
      // Never queue up more than half a screen, so the page stops soon after the wheel does.
      const reach = window.innerHeight / 2;
      const next = Math.max(window.scrollY - reach, Math.min(window.scrollY + reach, from + pixels * PACE));
      target = Math.max(start, Math.min(end, next));
      if (raf) return;
      position = window.scrollY;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      stop();
      root.classList.remove("reading-scroll");
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  return null;
}
