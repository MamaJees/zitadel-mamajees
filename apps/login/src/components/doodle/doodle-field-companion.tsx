"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { DoodleGazeFace } from "./doodle-gaze-face";
import { caretAt, useDoodleGaze } from "./use-doodle-gaze";

type Props = {
  loginName: string;
  children: ReactNode;
  /** When true, look-away / sleepy while any nested password field is revealed. */
  lookAwayOnReveal?: boolean;
  size?: number;
  className?: string;
};

function isTrackable(el: EventTarget | null): el is HTMLInputElement {
  return (
    !!el &&
    el instanceof HTMLInputElement &&
    (el.type === "password" ||
      el.type === "text" ||
      el.type === "email" ||
      el.inputMode === "numeric" ||
      el.autocomplete === "one-time-code" ||
      el.dataset.revealable === "true")
  );
}

/**
 * Large doodle face above a field cluster. Tracks caret while focused,
 * pointer otherwise; sleepy when a revealable password is shown.
 */
export function DoodleFieldCompanion({
  loginName,
  children,
  lookAwayOnReveal = false,
  size = 112,
  className = "",
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { faceRef, lookAt, offset } = useDoodleGaze();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const activeInput = useRef<HTMLInputElement | null>(null);
  const focusedRef = useRef(false);
  const revealedRef = useRef(false);

  const aim = useCallback(() => {
    if (lookAwayOnReveal && revealedRef.current) {
      lookAt("rest");
      return;
    }
    const input = activeInput.current;
    if (focusedRef.current && input) {
      const at = caretAt(input);
      if (at) {
        lookAt(at);
        return;
      }
    }
    lookAt("pointer");
  }, [lookAwayOnReveal, lookAt]);

  const setFocusedBoth = (v: boolean) => {
    focusedRef.current = v;
    setFocused(v);
  };

  const setRevealedBoth = (v: boolean) => {
    revealedRef.current = v;
    setRevealed(v);
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const onFocusIn = (e: FocusEvent) => {
      if (!isTrackable(e.target)) return;
      activeInput.current = e.target;
      setFocusedBoth(true);
      // Reveal state comes only from doodle-reveal — do not re-read stale type/data-revealed here
      // (Show click focuses before React commits the new type).
      requestAnimationFrame(() => aim());
    };

    const onFocusOut = (e: FocusEvent) => {
      if (!isTrackable(e.target)) return;
      // Defer: Show/Hide steals focus briefly then returns it to the input
      requestAnimationFrame(() => {
        const still = root.querySelector("input:focus");
        if (still instanceof HTMLInputElement && isTrackable(still)) {
          activeInput.current = still;
          setFocusedBoth(true);
          aim();
          return;
        }
        setFocusedBoth(false);
        activeInput.current = null;
        lookAt("pointer");
      });
    };

    const onInput = () => aim();

    const onReveal = (e: Event) => {
      const detail = (e as CustomEvent<{ revealed: boolean }>).detail;
      if (typeof detail?.revealed !== "boolean") return;
      setRevealedBoth(detail.revealed);
      // Aim on next frame so input type/data-revealed have committed
      requestAnimationFrame(() => aim());
    };

    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);
    root.addEventListener("keyup", onInput);
    root.addEventListener("click", onInput);
    root.addEventListener("select", onInput);
    root.addEventListener("input", onInput);
    root.addEventListener("doodle-reveal", onReveal as EventListener);

    // Autofocus often fires before these listeners attach — sync now
    const active = document.activeElement;
    if (active instanceof HTMLInputElement && root.contains(active) && isTrackable(active)) {
      activeInput.current = active;
      setFocusedBoth(true);
      if (lookAwayOnReveal) {
        setRevealedBoth(active.dataset.revealed === "true");
      }
      aim();
    } else {
      aim();
    }

    return () => {
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
      root.removeEventListener("keyup", onInput);
      root.removeEventListener("click", onInput);
      root.removeEventListener("select", onInput);
      root.removeEventListener("input", onInput);
      root.removeEventListener("doodle-reveal", onReveal as EventListener);
    };
  }, [aim, lookAt, lookAwayOnReveal]);

  useEffect(() => {
    if (!focused || (lookAwayOnReveal && revealed)) return;
    const on = () => aim();
    addEventListener("scroll", on, { passive: true, capture: true });
    addEventListener("resize", on, { passive: true });
    return () => {
      removeEventListener("scroll", on, { capture: true });
      removeEventListener("resize", on);
    };
  }, [focused, revealed, lookAwayOnReveal, aim]);

  // Keep aiming while revealed toggles / focus changes
  useEffect(() => {
    aim();
  }, [focused, revealed, aim]);

  const sleepy = lookAwayOnReveal && revealed;

  return (
    <div ref={rootRef} className={`doodle-field-companion ${className}`}>
      <DoodleGazeFace loginName={loginName || "anonymous"} size={size} offset={offset} sleepy={sleepy} faceRef={faceRef} />
      <p className="doodle-gaze-caption text-center text-xs text-black/50 dark:text-white/50" aria-live="polite">
        {sleepy ? "Not looking." : focused ? "Watching you type." : "\u00a0"}
      </p>
      <div className="doodle-field-companion-body mt-2">{children}</div>
    </div>
  );
}
