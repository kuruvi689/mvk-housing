"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import WhatsAppButton from "./WhatsAppButton";

const FRAME_COUNT = 599;
const PRELOAD = 20;
/** Frames spread over the whole walk that load first, so scrolling ahead always has a close one. */
const COARSE_STEP = 12;
const CONCURRENCY = 12;
/** Frames each side of the current one kept decoded. All 599 decoded at once would need about 2 GB. */
const WINDOW = 12;
/** The camera is a damped spring: it eases in and out, and has a top speed (walks per second). Room buttons may fly faster. */
const STIFFNESS = { wheel: 6, touch: 9 };
const TOP_SPEED = { scroll: 0.18, button: 0.5 };
const FADE = 0.03;

/** Scroll range of each room (0..1), and where its navigation button lands. Follows the film, at one camera speed. */
const BEATS = [
  { from: 0, to: 0.18, jump: 0, nav: "walkNavExterior", title: "" },
  { from: 0.18, to: 0.455, jump: 0.33, nav: "walkNavLiving", title: "walkLiving" },
  { from: 0.455, to: 0.57, jump: 0.49, nav: "walkNavKitchen", title: "walkKitchen" },
  { from: 0.57, to: 0.845, jump: 0.81, nav: "walkNavSuite", title: "walkSuite" },
  { from: 0.845, to: 1, jump: 0.95, nav: "walkNavWhole", title: "walkWhole" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => clamp(v) * clamp(v) * (3 - 2 * clamp(v));
/** Upright screens get frames already cropped to 3:4, about half the download. */
const TALL = "(max-aspect-ratio: 3/4)";
const frameSrc = (i: number, set: string) => `/frames/house/${set}/frame_${String(i + 1).padStart(4, "0")}.webp`;

export default function WalkthroughHero() {
  const { t, lang } = useLanguage();
  const wrapperRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const navRef = useRef<HTMLElement>(null);
  const goRef = useRef<(progress: number) => void>(() => {});
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrapper || !canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // shortcut: the frame set is picked once, a tablet turned on its side keeps the upright one until reload
    const set = window.matchMedia(TALL).matches ? "tall" : "wide";
    const stiffness = window.matchMedia("(pointer: coarse)").matches ? STIFFNESS.touch : STIFFNESS.wheel;
    const blobs: Blob[] = [];
    const bitmaps = new Map<number, ImageBitmap>();
    const decoding = new Set<number>();
    const requested = new Set<number>();
    let target = 0;
    let shown = 0;
    let speed = 0;
    let topSpeed = TOP_SPEED.scroll;
    let last = 0;
    let drawn = -1;
    let raf = 0;
    let stopped = false;

    const frameAt = (p: number) => Math.round(p * (FRAME_COUNT - 1));

    /** Closest frame to `i` that passes `ok`, or -1. */
    const nearest = (i: number, ok: (f: number) => boolean) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (i - d >= 0 && ok(i - d)) return i - d;
        if (i + d < FRAME_COUNT && ok(i + d)) return i + d;
      }
      return -1;
    };

    const draw = (force = false) => {
      const i = nearest(frameAt(shown), (f) => bitmaps.has(f));
      if (i < 0 || (i === drawn && !force)) return;
      const frame = bitmaps.get(i)!;
      const scale = Math.max(canvas.width / frame.width, canvas.height / frame.height);
      const w = frame.width * scale;
      const h = frame.height * scale;
      ctx.drawImage(frame, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      drawn = i;
      canvas.dataset.frame = String(i);
    };

    /** Decodes frames around the current one off the main thread, and frees the ones left behind. */
    const decodeNearby = () => {
      // Aim a little ahead of a moving camera.
      const centre = nearest(frameAt(clamp(shown + speed * 0.1)), (f) => f in blobs);
      if (centre < 0) return;
      const wanted = (f: number) => Math.abs(f - centre) <= WINDOW;
      bitmaps.forEach((bitmap, f) => {
        if (wanted(f) || f === drawn) return;
        bitmap.close();
        bitmaps.delete(f);
      });
      // Closest first and only a few at a time, so a long jump never waits behind frames it flew past.
      while (decoding.size < CONCURRENCY) {
        const f = nearest(centre, (n) => wanted(n) && n in blobs && !bitmaps.has(n) && !decoding.has(n));
        if (f < 0) return;
        decoding.add(f);
        createImageBitmap(blobs[f])
          .then((bitmap) => {
            if (stopped) return bitmap.close();
            bitmaps.set(f, bitmap);
            draw();
          })
          .catch(() => delete blobs[f])
          .finally(() => {
            decoding.delete(f);
            if (!stopped) decodeNearby();
          });
      }
    };

    const load = async (i: number) => {
      requested.add(i);
      try {
        // Low priority: a click on a link must never wait behind the frames.
        const response = await fetch(frameSrc(i, set), { priority: "low" });
        if (!response.ok || stopped) return;
        blobs[i] = await response.blob();
        decodeNearby();
      } catch {
        // A missing frame is skipped: the nearest loaded one stays on screen.
      }
    };

    const stream = async () => {
      while (!stopped) {
        const coarse = nearest(frameAt(target), (f) => f % COARSE_STEP === 0 && !requested.has(f));
        const next = coarse < 0 ? nearest(frameAt(target), (f) => !requested.has(f)) : coarse;
        if (next < 0) return;
        await load(next);
      }
    };

    const render = () => {
      decodeNearby();
      draw();
      BEATS.forEach(({ from, to }, i) => {
        const el = captionRefs.current[i];
        if (!el) return;
        const fadeIn = from === 0 ? 1 : smooth((shown - from) / FADE);
        const fadeOut = to === 1 ? 1 : smooth((to - shown) / FADE);
        const opacity = Math.min(fadeIn, fadeOut);
        el.style.opacity = String(opacity);
        el.style.visibility = opacity > 0 ? "visible" : "hidden";
        el.style.transform = `translateY(${(1 - fadeIn) * 16 - (1 - fadeOut) * 16}px)`;
      });
      setActive(BEATS.findIndex(({ to }) => shown < to || to === 1));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(true);
    };

    const tick = (now: number) => {
      // Real time, not frames, so it feels the same on 60 and 120 Hz screens.
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      speed += (stiffness * stiffness * (target - shown) - 2 * stiffness * speed) * dt;
      speed = Math.max(-topSpeed, Math.min(topSpeed, speed));
      shown = clamp(shown + speed * dt);
      const settled = Math.abs(target - shown) < 0.0002 && Math.abs(speed) < 0.002;
      if (settled) {
        shown = target;
        speed = 0;
        topSpeed = TOP_SPEED.scroll;
      }
      render();
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const scrollable = () => wrapper.offsetHeight - window.innerHeight;
    const onScroll = () => {
      target = clamp(-wrapper.getBoundingClientRect().top / scrollable());
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      resize();
      if (!reduced) onScroll();
    };

    resize();
    window.addEventListener("resize", onResize);

    if (reduced) {
      // No scrubbing: the room buttons swap one still picture for another.
      goRef.current = (p) => {
        shown = p;
        render();
        if (!requested.has(frameAt(p))) load(frameAt(p));
      };
      load(0);
    } else {
      goRef.current = (p) => {
        topSpeed = TOP_SPEED.button;
        window.scrollTo({ top: window.scrollY + wrapper.getBoundingClientRect().top + p * scrollable() });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      Promise.all(Array.from({ length: PRELOAD }, (_, i) => load(i))).then(() => {
        for (let n = 0; n < CONCURRENCY; n++) stream();
      });
    }

    return () => {
      stopped = true;
      bitmaps.forEach((bitmap) => bitmap.close());
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Long labels (Tamil) overflow the pill on phones: keep the current room in view.
  useEffect(() => {
    const nav = navRef.current;
    const button = nav?.children[active] as HTMLElement | undefined;
    if (nav && button) nav.scrollLeft = button.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2;
  }, [active, lang]);

  return (
    // -mt-16 slides the first screen under the 4rem sticky header, so it is not cut off at the bottom.
    <section
      ref={wrapperRef}
      id="walkthrough"
      aria-label={t("walkLabel")}
      className="relative -mt-16 h-[100dvh] bg-obsidian motion-safe:h-[1100vh] motion-safe:md:h-[1400vh]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-obsidian text-cream">
        <picture>
          <source media={TALL} srcSet={frameSrc(0, "tall")} />
          <img src={frameSrc(0, "wide")} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(10,9,6,0.92)_0%,rgba(10,9,6,0.6)_35%,transparent_70%),linear-gradient(to_top,rgba(10,9,6,0.75)_0%,transparent_45%)]"
        />

        {BEATS.map((beat, i) => (
          <div
            key={beat.nav}
            ref={(el) => {
              captionRefs.current[i] = el;
            }}
            data-testid={`walk-caption-${i}`}
            style={i === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
            className="absolute bottom-40 left-5 right-5 isolate md:bottom-28 md:left-12 [@media(max-height:500px)]:bottom-20"
          >
            {i === 0 ? (
              <>
                {/* Phones: the bright hall behind the opening door would swallow the text. */}
                <div aria-hidden="true" className="absolute -inset-x-5 -bottom-10 -top-16 -z-10 bg-gradient-to-t from-obsidian/75 via-obsidian/70 to-transparent md:hidden" />
                <h1
                  className={`max-w-2xl font-display font-medium leading-[1.1] [@media(max-height:500px)]:text-4xl ${
                    lang === "ta" ? "text-2xl min-[360px]:text-[1.6rem] sm:text-4xl md:text-5xl" : "text-3xl min-[360px]:text-4xl sm:text-5xl md:text-6xl"
                  }`}
                >
                  {t("heroTitle")}
                </h1>
                <p className="mt-4 max-w-xl text-sm text-cream/80 sm:text-base md:text-lg [@media(max-height:600px)]:hidden">
                  {t("heroDesc")}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <WhatsAppButton label={t("getInTouch")} track="hero" />
                  <Link href="/buy" className="link py-3">
                    {t("heroCtaSecondary")}
                  </Link>
                </div>
                <p className="mt-6 text-sm text-cream/70 motion-reduce:hidden [@media(max-height:500px)]:hidden">
                  {t("walkCue")} <span aria-hidden="true">↓</span>
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-3xl font-medium leading-tight md:text-5xl">{t(beat.title)}</p>
                {/* The walk ends on the main action, while the whole house is on screen. */}
                {beat.to === 1 && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <WhatsAppButton label={t("getInTouch")} track="walkthrough-end" />
                    <Link href="/buy" className="link py-3">
                      {t("heroCtaSecondary")}
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        ))}

        <a
          href="#projects"
          className="absolute right-4 top-20 flex min-h-11 items-center rounded-full border border-cream/20 bg-obsidian/70 px-4 text-sm text-cream/90 backdrop-blur transition-colors hover:border-cream/60 md:right-8"
        >
          {t("walkSkip")}
        </a>
        <p className="absolute left-4 top-[5.5rem] rounded-md bg-obsidian/70 px-2 py-1 text-xs text-cream md:left-12">
          {t("walkNote")}
        </p>

        <nav
          ref={navRef}
          aria-label={t("walkLabel")}
          className="absolute bottom-24 left-1/2 flex max-w-[calc(100%-1.5rem)] -translate-x-1/2 overflow-x-auto rounded-full border border-cream/15 bg-obsidian/60 p-1 backdrop-blur [scrollbar-width:none] md:bottom-6 [@media(max-height:500px)]:bottom-4"
        >
          {BEATS.map((beat, i) => (
            <button
              key={beat.nav}
              type="button"
              aria-current={i === active ? "true" : undefined}
              onClick={() => goRef.current(beat.jump)}
              className={`whitespace-nowrap rounded-full min-h-11 px-2 text-xs transition-colors sm:px-3 md:px-4 md:text-sm ${
                i === active ? "bg-cream/20 text-cream" : "text-cream/75 hover:text-cream"
              }`}
            >
              {t(beat.nav)}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
