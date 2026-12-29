"use client";

import Link from "next/link";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { mvkTheme } from "@/theme/mvk";
import { LanguageProvider } from "@/i18n/LanguageProvider";

/** Astryx (Meta's open-source design system) in the MVK theme, plus English and Tamil. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={mvkTheme} mode="light">
      <LinkProvider component={Link}>
        <LanguageProvider>{children}</LanguageProvider>
      </LinkProvider>
    </Theme>
  );
}
