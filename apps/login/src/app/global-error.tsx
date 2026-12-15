"use client";

import "@/styles/globals.scss";

import { Button } from "@/components/button";
import { DynamicTheme } from "@/components/dynamic-theme";
import { LoginSketchScene } from "@/components/login-sketch-scene";
import { DoodlatarRoughFilters, RoughFilters, SketchAnimateProvider } from "@/components/sketchbook";
import { ThemeProvider } from "@/components/theme-provider";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    // global-error must include html and body tags; no next-intl provider here — hardcode copy
    <html className="sketch-skin font-body" suppressHydrationWarning>
      <body className="font-body">
        <RoughFilters />
        <DoodlatarRoughFilters />
        <ThemeProvider>
          <SketchAnimateProvider animate>
            <div className="sketch-canvas bg-background-light-500 dark:bg-background-dark-500 relative flex min-h-dvh flex-col justify-center overflow-x-hidden">
              <LoginSketchScene />
              <div className="relative mx-auto w-full max-w-[1100px] pt-14 pb-14 lg:py-8">
                <DynamicTheme branding={undefined}>
                  <div className="flex flex-col space-y-4">
                    <h1>Something went wrong</h1>
                    <p className="ztdl-p">An unexpected error occurred.</p>
                  </div>

                  <div className="w-full space-y-4">
                    {error?.message && (
                      <div className="text-sm text-red-500 dark:text-red-500">
                        <span className="font-bold">Error:</span> {error.message}
                      </div>
                    )}
                    <Button data-i18n-key="error.tryagain" onClick={() => reset()}>
                      Try Again
                    </Button>
                  </div>
                </DynamicTheme>
              </div>
            </div>
          </SketchAnimateProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
