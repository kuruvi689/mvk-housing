"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

const doors = [
  { href: "/buy", image: "/images/buy.webp", title: "buyTitle", text: "buyText", cta: "buyCta", button: "bg-gold group-hover:bg-[#d9b876]" },
  { href: "/sell", image: "/images/sell.webp", title: "sellTitle", text: "sellText", cta: "sellCta", button: "bg-cream group-hover:bg-white" },
];

/** The heart of the site: the screen splits in two, one door for buyers and one for sellers. */
export default function Fork() {
  const { t } = useLanguage();

  return (
    <section id="start" className="night">
      <h2 className="px-5 py-10 font-display text-3xl leading-tight md:px-12 md:py-14 md:text-5xl">{t("forkTitle")}</h2>
      <div className="grid gap-px md:grid-cols-2">
        {doors.map((door) => (
          <Link
            key={door.href}
            href={door.href}
            className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden p-6 -outline-offset-4 md:h-[min(44rem,80vh)] md:p-12"
          >
            <Image
              src={door.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
            />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/70 via-40% to-obsidian/10" />
            <h3 className="font-display text-4xl leading-tight md:text-6xl">{t(door.title)}</h3>
            <p className="mt-3 max-w-md text-cream/85 md:text-lg">{t(door.text)}</p>
            <span className={`mt-7 inline-flex min-h-14 items-center self-start rounded-md px-7 py-2 font-medium text-obsidian transition-colors ${door.button}`}>
              {t(door.cta)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
