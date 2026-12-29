"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Fork() {
  const { t } = useLanguage();

  return (
    <section className="bg-cream pb-10 pt-20 md:pb-14 md:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-2xl font-display text-3xl font-medium leading-tight md:text-5xl">{t("forkTitle")}</h2>

        <div className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-5">
          <div className="grid overflow-hidden rounded-2xl border border-ink/10 bg-cream-card sm:grid-cols-2 lg:col-span-3">
            <div className="relative min-h-56">
              <Image
                src="/images/projects/vk-maruthi.webp"
                alt="VK Maruthi in Moovarasampet, built by MVK Housing"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start p-6 md:p-8">
              <h3 className="font-display text-2xl font-medium">{t("buyTitle")}</h3>
              <p className="mb-8 mt-3 text-ink/75">{t("buyText")}</p>
              <Link href="/buy" className="btn btn-dark mt-auto w-full">
                {t("buyCta")}
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start rounded-2xl border border-ink/10 p-6 md:p-8 lg:col-span-2">
            <h3 className="font-display text-2xl font-medium">{t("sellTitle")}</h3>
            <p className="mb-8 mt-3 text-ink/75">{t("sellText")}</p>
            <Link href="/sell" className="btn btn-secondary mt-auto w-full">
              {t("sellCta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
