"use client";

import { Fingerprint, PasswordKey } from "@/components/doodle/doodle-icons";
import { Label, Radio, RadioGroup } from "@headlessui/react";
import { Translated } from "./translated";

export enum AuthenticationMethod {
  Passkey = "passkey",
  Password = "password",
}

export const methods = [AuthenticationMethod.Passkey, AuthenticationMethod.Password];

export function AuthenticationMethodRadio({
  selected,
  selectionChanged,
}: {
  selected: any;
  selectionChanged: (value: any) => void;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md">
        <RadioGroup value={selected} onChange={selectionChanged}>
          <Label className="sr-only">Server size</Label>
          <div className="flex flex-row space-x-4">
            {methods.map((method) => (
              <Radio
                key={method}
                value={method}
                data-testid={method + "-radio"}
                className={({ focus, checked }) =>
                  `doodle-panel doodle-row ${focus ? "doodle-tile-focus" : ""} ${
                    checked
                      ? "doodle-tile-active bg-background-light-400 dark:bg-background-dark-400"
                      : "bg-background-light-400 dark:bg-background-dark-400"
                  } relative flex h-full flex-1 cursor-pointer rounded-lg border px-5 py-4 focus:outline-none dark:hover:bg-white/10`
                }
              >
                <div className="flex w-full flex-col items-center text-sm">
                  {method === "passkey" && (
                    <span className="mb-3 block h-8 w-8">
                      <Fingerprint />
                    </span>
                  )}
                  {method === "password" && (
                    <span className="mb-3 block h-8 w-8">
                      <PasswordKey />
                    </span>
                  )}

                  <Label>
                    {method === AuthenticationMethod.Passkey && (
                      <Translated i18nKey="methods.passkey" namespace="register" />
                    )}
                    {method === AuthenticationMethod.Password && (
                      <Translated i18nKey="methods.password" namespace="register" />
                    )}
                  </Label>
                </div>
              </Radio>
            ))}
          </div>
        </RadioGroup>
      </div>
    </div>
  );
}
