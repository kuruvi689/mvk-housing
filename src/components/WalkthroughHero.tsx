"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { whatsappHref } from "@/lib/whatsapp";

const FRAME_COUNT = 280;
const PRELOAD = 20;
const CONCURRENCY = 6;
/** Frames each side of the current one kept decoded. All 280 decoded at once would need about 1 GB. */
const WINDOW = 10;
const LERP = 0.08;
const FADE = 0.03;

/** Scroll range of each room (0..1), and where its navigation button lands. */
const BEATS = [
  { from: 0, to: 0.18, jump: 0, nav: "walkNavExterior", title: "" },
  { from: 0.18, to: 0.38, jump: 0.27, nav: "walkNavLiving", title: "walkLiving" },
  { from: 0.38, to: 0.58, jump: 0.44, nav: "walkNavKitchen", title: "walkKitchen" },
  { from: 0.58, to: 0.78, jump: 0.745, nav: "walkNavSuite", title: "walkSuite" },
  { from: 0.78, to: 1, jump: 0.92, nav: "walkNavWhole", title: "walkWhole" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const frameSrc = (i: number) => `/frames/walkthrough/frame_${String(i + 1).padStart(4, "0")}.webp`;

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
    const blobs: Blob[] = [];
    const bitmaps = new Map<number, ImageBitmap>();
    const decoding = new Set<number>();
    const requested = new Set<number>();
    let target = 0;
    let shown = 0;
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
      const centre = nearest(frameAt(shown), (f) => f in blobs);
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
        const response = await fetch(frameSrc(i));
        if (!response.ok || stopped) return;
        blobs[i] = await response.blob();
        decodeNearby();
      } catch {
        // A missing frame is skipped: the nearest loaded one stays on screen.
      }
    };

    const stream = async () => {
      while (!stopped) {
        const next = nearest(frameAt(target), (f) => !requested.has(f));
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
        const fadeIn = from === 0 ? 1 : clamp((shown - from) / FADE);
        const fadeOut = to === 1 ? 1 : clamp((to - shown) / FADE);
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

    const tick = () => {
      shown += (target - shown) * LERP;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      render();
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };

    const scrollable = () => wrapper.offsetHeight - window.innerHeight;
    const onScroll = () => {
      target = clamp(-wrapper.getBoundingClientRect().top / scrollable());
      if (!raf) raf = requestAnimationFrame(tick);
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
      goRef.current = (p) =>
        window.scrollTo({ top: window.scrollY + wrapper.getBoundingClientRect().top + p * scrollable() });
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
      aria-label={t("walkLabel")}
      className="relative -mt-16 h-[100dvh] bg-obsidian motion-safe:h-[600vh] motion-safe:md:h-[650vh]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-obsidian text-cream">
        <Image src={frameSrc(0)} alt="" fill priority unoptimized className="object-cover" />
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
            className="absolute bottom-40 left-5 right-5 md:bottom-28 md:left-12 [@media(max-height:500px)]:bottom-20"
          >
            {i === 0 ? (
              <>
                <p className="text-xs uppercase tracking-widest text-gold-antique [@media(max-height:700px)]:hidden">{t("heroEyebrow")}</p>
                <h1
                  className={`mt-4 font-display font-medium leading-[1.1] [@media(max-height:500px)]:text-4xl ${
                    lang === "ta" ? "text-[1.6rem] min-[400px]:text-3xl md:text-5xl" : "text-4xl sm:text-5xl md:text-6xl"
                  }`}
                >
                  {t("heroTitleLine1")}
                  <br />
                  <span className="italic text-gold-antique">{t("heroTitleLine2")}</span>
                </h1>
                <p className="mt-4 max-w-xl text-sm text-cream/80 sm:text-base md:text-lg [@media(max-height:500px)]:hidden">
                  {t("heroDesc")}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/buy"
                    className="rounded-full bg-gold-antique px-5 py-3 text-sm font-medium text-obsidian sm:px-6 sm:text-base transition-colors hover:bg-gold-light"
                  >
                    {t("heroCtaPrimary")}
                  </Link>
                  <a
                    href={whatsappHref("Hi MVK Housing, I'd like to get in touch.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-wa-label="hero"
                    className="rounded-full border border-cream/40 px-5 py-3 text-sm font-medium text-cream sm:px-6 sm:text-base transition-colors hover:border-gold-antique hover:text-gold-antique"
                  >
                    {t("heroCtaSecondary")}
                  </a>
                </div>
                <p className="mt-6 text-sm text-cream/70 motion-reduce:hidden [@media(max-height:500px)]:hidden">
                  {t("walkCue")} <span aria-hidden="true">↓</span>
                </p>
              </>
            ) : (
              <>
                <span aria-hidden="true" className="block h-px w-12 bg-gold-antique" />
                <p className="mt-4 font-display text-3xl font-medium leading-tight md:text-5xl">{t(beat.title)}</p>
              </>
            )}
          </div>
        ))}

        <a
          href="#projects"
          className="absolute right-4 top-20 rounded-full border border-cream/20 bg-obsidian/60 px-4 py-2 text-xs text-cream/90 backdrop-blur transition-colors hover:border-gold-antique hover:text-gold-antique md:right-8"
        >
          {t("walkSkip")}
        </a>
        <p className="absolute left-5 top-[5.6rem] text-[11px] text-cream/90 [text-shadow:0_1px_3px_#0A0906] md:left-12">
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
              className={`whitespace-nowrap rounded-full px-2 py-2.5 text-[11px] transition-colors sm:px-3 md:px-4 md:text-sm ${
                i === active ? "bg-gold-antique text-obsidian" : "text-cream/80 hover:text-gold-antique"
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
