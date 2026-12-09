"use client";

import { Button } from "@/components/button";
import { DynamicTheme } from "@/components/dynamic-theme";
import { Translated } from "@/components/translated";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.log("logging error:", error);
  }, [error]);

  return (
    <DynamicTheme branding={undefined}>
      <div className="flex flex-col space-y-4">
        <h1>
          <Translated i18nKey="title" namespace="error" />
        </h1>
        <p className="ztdl-p">
          <Translated i18nKey="description" namespace="error" />
        </p>
      </div>

      <div className="w-full space-y-4">
        {error?.message && (
          <div className="text-sm text-red-500 dark:text-red-500">
            <strong className="font-bold">Error:</strong> {error.message}
          </div>
        )}
        <Button data-i18n-key="error.tryagain" onClick={() => reset()}>
          <Translated i18nKey="tryagain" namespace="error" />
        </Button>
      </div>
    </DynamicTheme>
  );
}
