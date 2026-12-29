"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Progress of one stage (0..1) inside the overall scroll progress. */
const stage = (p: number, start: number, end: number) => clamp((p - start) / (end - start));

/**
 * Scroll-driven "plot to finished home" sequence: an empty plot, the blueprint
 * drawing itself, the structure rising, then the finished house in gold.
 */
export default function BuildJourney() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setP(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      setP(total > 0 ? clamp(-rect.top / total) : 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const blueprint = stage(p, 0.12, 0.4);
  const structure = stage(p, 0.4, 0.68);
  const finish = stage(p, 0.68, 0.92);

  const steps = [
    { label: t("stagePlot"), text: t("journeyPlot") },
    { label: t("stageBlueprint"), text: t("journeyBlueprint") },
    { label: t("stageStructure"), text: t("journeyStructure") },
    { label: t("stageFinished"), text: t("journeyFinished") },
  ];
  const active = p < 0.12 ? 0 : p < 0.4 ? 1 : p < 0.68 ? 2 : 3;
  const outline = 1100;

  return (
    <section ref={ref} aria-label={t("journeyTitle")} className="relative h-[260vh] bg-ink text-cream">
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden">
        <div className="mx-auto grid h-full max-w-6xl content-center items-center gap-4 px-5 md:grid-cols-2 md:gap-8 md:px-8">
          <div className="order-2 md:order-1">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">{t("journeyEyebrow")}</p>
            <h2 className="mt-2 font-display text-2xl md:mt-3 md:text-5xl font-semibold">{t("journeyTitle")}</h2>

            {/* phone: only the current stage, so the panel fits one screen */}
            <div className="mt-4 border-l-2 border-gold pl-4 md:hidden" aria-live="polite">
              <p className="text-xs text-gold/80">0{active + 1} / 04</p>
              <p className="font-display text-lg">{steps[active].label}</p>
              <p className="mt-1 text-sm text-cream/60">{steps[active].text}</p>
            </div>

            <ol className="mt-8 hidden space-y-4 md:block">
              {steps.map((s, i) => (
                <li
                  key={s.label}
                  className={`border-l-2 pl-4 transition-all duration-500 ${
                    i === active ? "border-gold opacity-100" : "border-cream/10 opacity-40"
                  }`}
                >
                  <p className="text-xs text-gold/80">0{i + 1}</p>
                  <p className="font-display text-lg md:text-xl">{s.label}</p>
                  <p
                    className={`text-sm text-cream/60 overflow-hidden transition-all duration-500 ${
                      i === active ? "max-h-24 mt-1" : "max-h-0"
                    }`}
                  >
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-5 h-px w-full bg-cream/10 md:mt-8">
              <div className="h-px bg-gold" style={{ width: `${Math.round(p * 100)}%` }} />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <svg viewBox="0 0 520 380" className="mx-auto w-full max-h-[38vh] md:max-h-[70vh]" role="img" aria-label={steps[active].label}>
              <defs>
                <linearGradient id="bj-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d9b876" />
                  <stop offset="100%" stopColor="#8f7231" />
                </linearGradient>
                <pattern id="bj-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" fill="none" stroke="#d9b876" strokeOpacity="0.08" />
                </pattern>
              </defs>

              {/* plot */}
              <rect x="0" y="0" width="520" height="380" fill="url(#bj-grid)" opacity={1 - finish * 0.7} />
              <rect x="0" y="318" width="520" height="62" fill="#2a231c" />
              <line x1="0" y1="318" x2="520" y2="318" stroke="#b6924f" strokeOpacity="0.5" />
              <rect x="70" y="300" width="380" height="18" fill="none" stroke="#b6924f" strokeDasharray="6 6" strokeOpacity={0.6 - finish * 0.4} />
              {/* palms */}
              {[30, 488].map((x) => (
                <g key={x} opacity={0.35 + finish * 0.65}>
                  <path d={`M${x} 318 Q${x + 4} 260 ${x} 210`} stroke="#6b5a3e" strokeWidth="5" fill="none" />
                  <path d={`M${x} 212 q-30 -4 -44 18 M${x} 212 q30 -4 44 18 M${x} 212 q-18 -24 -40 -22 M${x} 212 q18 -24 40 -22`} stroke="#4f6b3a" strokeWidth="6" fill="none" strokeLinecap="round" />
                </g>
              ))}

              {/* blueprint outline draws itself */}
              <path
                d="M110 300 V170 H410 V300 M90 172 L260 70 L430 172 M200 300 V230 H250 V300 M290 210 H360 V260 H290 Z M140 210 H180 V250 H140 Z"
                fill="none"
                stroke="#d9b876"
                strokeWidth="2"
                strokeDasharray={outline}
                strokeDashoffset={outline * (1 - blueprint)}
                opacity={1 - finish * 0.6}
              />

              {/* structure rises */}
              <g style={{ transformOrigin: "260px 300px", transform: `scaleY(${structure})` }}>
                <rect x="110" y="170" width="300" height="130" fill="#3a332b" />
                {[110, 205, 300, 395].map((x) => (
                  <rect key={x} x={x} y="170" width="15" height="130" fill="#4a4138" />
                ))}
                <rect x="104" y="164" width="312" height="10" fill="#4a4138" />
              </g>

              {/* finished: roof, windows, door, wall */}
              <g opacity={finish}>
                <path d="M90 172 L260 70 L430 172 Z" fill="url(#bj-gold)" />
                <rect x="110" y="170" width="300" height="130" fill="#efe8d8" />
                <rect x="200" y="230" width="50" height="70" fill="#1c1815" />
                <rect x="290" y="210" width="70" height="50" fill="#d9b876" opacity="0.9" />
                <rect x="140" y="210" width="40" height="40" fill="#d9b876" opacity="0.9" />
                <rect x="70" y="296" width="380" height="22" fill="#d8cfbd" />
                <rect x="236" y="296" width="70" height="22" fill="#1c1815" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
