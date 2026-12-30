"use client";

import Link from "next/link";
import { locality, projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";
import { contact } from "@/lib/schema";
import { links } from "./Header";
import Logo from "./Logo";

export default function Footer() {
  const { t } = useLanguage();
  const heading = "mb-3 font-medium";
  const list = "text-[0.9375rem] text-cream/75 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center lg:[&_a]:min-h-8 [&_a:hover]:text-cream [&_a:hover]:underline";

  return (
    <footer id="contact" className="night">
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo stacked />
          <p className="mt-4 max-w-xs text-sm text-cream/75">{t("footerTagline")}</p>
        </div>

        <div>
          <h2 className={heading}>{t("footPages")}</h2>
          <ul className={list}>
            {links.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{t(p.label)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>{t("navProjects")}</h2>
          <ul className={list}>
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`}>
                  {p.name}, {locality(p)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>{t("navContact")}</h2>
          <ul className={list}>
            <li>
              <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Room on the right for the WhatsApp button on phones. */}
      <div className="wrap">
        <div className="flex flex-col justify-between gap-2 border-t border-cream/10 py-6 pr-20 text-xs text-cream/70 sm:flex-row md:pr-0">
          <span>&copy; {new Date().getFullYear()} MVK Housing</span>
          <span>{t("footerCredit")}</span>
        </div>
      </div>
    </footer>
  );
}
