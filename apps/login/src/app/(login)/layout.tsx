import "@/styles/globals.scss";

import { BackgroundWrapper } from "@/components/background-wrapper";
import { DoodleCursors } from "@/components/doodle/doodle-cursors";
import { DoodleScene } from "@/components/doodle/doodle-scene";
import { RoughFilters } from "@/components/doodle/rough-filters";
import { LanguageProvider } from "@/components/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Skeleton } from "@/components/skeleton";
import { ThemeProvider } from "@/components/theme-provider";
import ThemeSwitch from "@/components/theme-switch";
import { LANGS, getLanguage } from "@/lib/i18n";
import { getServiceConfig } from "@/lib/service-url";
import { getAllowedLanguages } from "@/lib/zitadel";
import * as Tooltip from "@radix-ui/react-tooltip";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Figtree, Lato, Shantell_Sans } from "next/font/google";
import { headers } from "next/headers";
import React, { Suspense } from "react";

const lato = Lato({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
});

const figtree = Figtree({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-figtree",
});

const shantell = Shantell_Sans({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-shantell",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("common");
  return { title: t("title") };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const _headers = await headers();
  const { serviceConfig } = getServiceConfig(_headers);

  let languages = LANGS;
  try {
    const settings = await getAllowedLanguages({ serviceConfig });
    if (settings.allowedLanguages?.length) {
      languages = settings.allowedLanguages
        .filter((code) => LANGS.find((l) => l.code === code))
        .map((code) => getLanguage(code));
    }
  } catch (e) {
    console.error("Failed to load supported languages", e);
  }

  return (
    <html className={`doodle-skin ${lato.className} ${figtree.variable} ${shantell.variable}`} suppressHydrationWarning>
      <head />
      <body className={figtree.className}>
        <RoughFilters />
        <DoodleCursors />
        <ThemeProvider>
          <Tooltip.Provider>
            <Suspense
              fallback={
                <BackgroundWrapper
                  className={`doodle-canvas bg-background-light-500 dark:bg-background-dark-500 relative flex min-h-dvh flex-col justify-center overflow-x-hidden`}
                >
                  <DoodleScene />
                  <div className="relative mx-auto w-full max-w-[440px] py-8">
                    <Skeleton>
                      <div className="h-40"></div>
                    </Skeleton>
                    <div className="flex flex-row items-center justify-end space-x-4 py-4">
                      <ThemeSwitch />
                    </div>
                  </div>
                </BackgroundWrapper>
              }
            >
              <LanguageProvider>
                <BackgroundWrapper
                  className={`doodle-canvas bg-background-light-500 dark:bg-background-dark-500 relative flex min-h-dvh flex-col justify-center overflow-x-hidden`}
                >
                  <DoodleScene />
                  <div className="relative mx-auto w-full max-w-[1100px] pt-14 pb-14 lg:py-8">
                    <div>{children}</div>
                    <div className="mx-auto flex max-w-[440px] flex-row items-center justify-end space-x-4 px-4 py-4 md:max-w-full md:px-8">
                      <LanguageSwitcher languages={languages} />
                      <ThemeSwitch />
                    </div>
                  </div>
                </BackgroundWrapper>
              </LanguageProvider>
            </Suspense>
          </Tooltip.Provider>
        </ThemeProvider>
        <a
          href="https://www.sharyap.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed right-3 bottom-2 z-40 text-[11px] text-black/45 underline-offset-2 transition-colors hover:text-black/80 hover:underline dark:text-white/45 dark:hover:text-white/80"
        >
          cursors by shar
        </a>
      </body>
    </html>
  );
}
