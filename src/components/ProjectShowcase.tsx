"use client";

import Image from "next/image";
import Link from "next/link";
import { delivered, openProject as open } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";
import Nameplate from "./Nameplate";
import WhatsAppButton from "./WhatsAppButton";

export default function ProjectShowcase() {
  const { t } = useLanguage();

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* The only dark block on this part of the page: the one home a visitor can still buy. */}
      <article className="flex flex-col items-start rounded-2xl bg-obsidian p-6 text-cream md:p-10 lg:col-span-3">
        <p className="text-sm text-cream/75">{t("openNow")}</p>
        <h3 className="mt-4">
          <Nameplate name={open.name} place={open.location} />
        </h3>
        <p className="figures mt-8 font-display text-5xl font-medium md:text-6xl">{open.price}</p>
        <p className="figures mt-3 text-lg text-cream/80">
          {open.bhk}, G+2, {open.areaSqft.toLocaleString("en-IN")} sq.ft
        </p>
        <div className="mt-10 flex w-full flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-center lg:mt-auto lg:pt-10">
          <WhatsAppButton
            label={t("openCta")}
            track="home:kundrathur-villa"
            message={`Hi MVK Housing, I'm interested in ${open.name}. Can you send me photos?`}
          />
          <Link href={`/projects/${open.slug}`} className="link py-3 text-center">
            {t("openDetails")}
          </Link>
        </div>
      </article>

      <div className="flex flex-col gap-6 lg:col-span-2">
        {delivered.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group grid grid-cols-5 overflow-hidden rounded-2xl border border-ink/10 bg-cream-card transition-colors hover:border-ink/30"
          >
            <div className="relative col-span-2 min-h-44">
              <Image
                src={p.image!}
                alt={`${p.name}, ${p.bhk} homes at ${p.location}`}
                fill
                sizes="(min-width: 1024px) 16vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-3 p-5">
              <p className="text-sm text-ink/70">{t("deliveredTag")}</p>
              <h3 className="mt-1 font-display text-xl font-medium group-hover:underline group-hover:underline-offset-4">
                {p.name}
              </h3>
              <p className="mt-2 text-sm text-ink/75">
                {p.units} {t("homesOf")} {p.bhk}
              </p>
              <p className="mt-1 text-sm text-ink/75">{p.location.split(",").pop()?.trim()}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
