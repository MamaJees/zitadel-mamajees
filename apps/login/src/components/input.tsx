"use client";

import { getComponentRoundness } from "@/lib/theme";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { clsx } from "clsx";
import {
  ChangeEvent,
  DetailedHTMLProps,
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
  Ref,
  useCallback,
  useEffect,
  useState,
} from "react";

export type TextInputProps = DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> & {
  label: string;
  suffix?: string;
  placeholder?: string;
  defaultValue?: string;
  error?: string | ReactNode;
  success?: string | ReactNode;
  disabled?: boolean;
  onChange?: (value: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (value: ChangeEvent<HTMLInputElement>) => void;
  roundness?: string;
  /** Show/hide toggle for password fields; notifies ancestors via `doodle-reveal` event. */
  revealable?: boolean;
};

const styles = (error: boolean, disabled: boolean, roundnessClasses: string = "rounded-md", revealable: boolean) =>
  clsx(
    {
      "sketch-input h-[40px] mb-[2px] p-[7px] bg-input-light-background dark:bg-input-dark-background transition-colors duration-300 grow": true,
      "border border-input-light-border dark:border-input-dark-border hover:border-black hover:dark:border-white focus:border-primary-light-500 focus:dark:border-primary-dark-500": true,
      "focus:outline-none focus:ring-0 text-base text-black dark:text-white placeholder:italic placeholder-gray-700 dark:placeholder-gray-700": true,
      "border border-warn-light-500 dark:border-warn-dark-500 hover:border-warn-light-500 hover:dark:border-warn-dark-500 focus:border-warn-light-500 focus:dark:border-warn-dark-500":
        error,
      "pointer-events-none text-gray-500 dark:text-gray-800 border border-input-light-border dark:border-input-dark-border hover:border-light-hoverborder hover:dark:border-hoverborder cursor-default":
        disabled,
      "pr-14": revealable,
    },
    roundnessClasses,
  );

function getDefaultInputRoundness(): string {
  return getComponentRoundness("input");
}

function assignRef<T>(r: Ref<T> | undefined, value: T | null) {
  if (!r) return;
  if (typeof r === "function") r(value);
  else (r as { current: T | null }).current = value;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      placeholder,
      defaultValue,
      suffix,
      required = false,
      error,
      disabled,
      success,
      onChange,
      onBlur,
      roundness,
      revealable = false,
      type,
      ...props
    },
    ref,
  ) => {
    const actualRoundness = roundness || getDefaultInputRoundness();
    const [shown, setShown] = useState(false);
    const [node, setNode] = useState<HTMLInputElement | null>(null);
    // react-hook-form may pass `ref` via spread props (React 19)
    const { ref: rhfRef, ...restProps } = props as typeof props & { ref?: Ref<HTMLInputElement> };

    const setRefs = useCallback(
      (el: HTMLInputElement | null) => {
        setNode(el);
        assignRef(ref, el);
        assignRef(rhfRef, el);
      },
      [ref, rhfRef],
    );

    const effectiveType = revealable ? (shown ? "text" : "password") : type;

    // Fire after commit so type/data-revealed match the event (avoids Show needing 2 clicks)
    useEffect(() => {
      if (!revealable || !node) return;
      node.dispatchEvent(new CustomEvent("doodle-reveal", { bubbles: true, detail: { revealed: shown } }));
    }, [shown, revealable, node]);

    return (
      <label className="text-12px text-input-light-label dark:text-input-dark-label relative flex flex-col">
        <span className={`font-hand mb-1 leading-3 ${error ? "text-warn-light-500 dark:text-warn-dark-500" : ""}`}>
          {label} {required && "*"}
        </span>
        <input
          suppressHydrationWarning
          {...restProps}
          ref={setRefs}
          className={styles(!!error, !!disabled, actualRoundness, revealable)}
          defaultValue={defaultValue}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={restProps.autoComplete ?? "off"}
          type={effectiveType}
          data-revealable={revealable ? "true" : undefined}
          data-revealed={revealable ? (shown ? "true" : "false") : undefined}
          onChange={(e) => {
            (restProps as InputHTMLAttributes<HTMLInputElement>).onChange?.(e);
            onChange?.(e);
          }}
          onBlur={(e) => {
            (restProps as InputHTMLAttributes<HTMLInputElement>).onBlur?.(e);
            onBlur?.(e);
          }}
        />

        {revealable && (
          <button
            type="button"
            tabIndex={-1}
            className="scribble-link absolute right-2 bottom-[22px] z-20 translate-y-1/2 text-[11px] font-semibold"
            aria-pressed={shown}
            aria-label={shown ? "Hide password" : "Show password"}
            onMouseDown={(e) => {
              // Keep focus on the input so gaze doesn't drop to pointer mid-toggle
              e.preventDefault();
            }}
            onClick={() => {
              setShown((s) => !s);
              node?.focus();
            }}
          >
            {shown ? "Hide" : "Show"}
          </button>
        )}

        {suffix && (
          <span
            className={clsx(
              "bg-background-light-500 dark:bg-background-dark-500 absolute right-[3px] bottom-[22px] z-30 translate-y-1/2 transform p-2",
              actualRoundness.split(" ")[0],
            )}
          >
            @{suffix}
          </span>
        )}

        <div className="leading-14.5px h-14.5px text-12px text-warn-light-500 dark:text-warn-dark-500 flex flex-row items-center">
          <span>{error ? error : " "}</span>
        </div>

        {success && (
          <div className="text-md mt-1 flex flex-row items-center text-green-500">
            <CheckCircleIcon className="h-4 w-4" />
            <span className="ml-1">{success}</span>
          </div>
        )}
      </label>
    );
  },
);
