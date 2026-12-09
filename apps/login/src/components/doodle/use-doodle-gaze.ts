"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type GazeTarget = { x: number; y: number } | "pointer" | "rest";

const MASK = "•";
const TRAVEL = 3.2; // viewBox units of pupil travel

/** Client coords of the caret in an input, or null. */
export function caretAt(input: HTMLInputElement): { x: number; y: number } | null {
  // type=password can report null selectionStart in some browsers until focused
  const i = input.selectionStart ?? input.value.length;
  if (i === null || i === undefined) return null;

  const cs = getComputedStyle(input);
  const mirror = document.createElement("span");
  mirror.style.cssText = "position:absolute;top:0;left:-9999px;visibility:hidden;white-space:pre";
  for (const p of [
    "fontFamily",
    "fontSize",
    "fontWeight",
    "fontStyle",
    "fontVariant",
    "letterSpacing",
    "textTransform",
  ] as const) {
    mirror.style[p] = cs[p];
  }
  mirror.textContent = input.type === "password" ? MASK.repeat(i) : input.value.slice(0, i);
  document.body.appendChild(mirror);
  const w = mirror.getBoundingClientRect().width;
  mirror.remove();

  const r = input.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return null;
  const inset = (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.paddingLeft) || 0);
  const stop = r.right - ((parseFloat(cs.borderRightWidth) || 0) + (parseFloat(cs.paddingRight) || 0));
  return {
    x: Math.min(Math.max(r.left + inset - input.scrollLeft + w, r.left + inset), stop),
    y: r.top + r.height / 2,
  };
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Gaze driver for doodle faces. Point pupils at caret, pointer, or rest (look-away).
 * `travel` is in SVG viewBox units.
 */
export function useDoodleGaze(travel = TRAVEL) {
  const faceRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<GazeTarget>("pointer");
  const pointerRef = useRef({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  // Start false so first frames aren't skipped; effect corrects for reduced-motion users
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = prefersReducedMotion();
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      reduced.current = mq.matches;
      if (mq.matches) setOffset({ x: 0, y: 0 });
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (reduced.current) return;
      const face = faceRef.current;
      if (!face) return;

      const box = face.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;

      let tx: number;
      let ty: number;
      const t = targetRef.current;
      if (t === "rest") {
        setOffset((prev) => (prev.x === 0 && prev.y === 0 ? prev : { x: 0, y: 0 }));
        return;
      }
      if (t === "pointer") {
        tx = pointerRef.current.x;
        ty = pointerRef.current.y;
      } else {
        tx = t.x;
        ty = t.y;
      }

      const dx = tx - cx;
      const dy = ty - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const scale = Math.min(1, dist / 120);
      const nx = (dx / dist) * travel * scale;
      const ny = (dy / dist) * travel * scale;
      setOffset((prev) => (Math.abs(prev.x - nx) < 0.04 && Math.abs(prev.y - ny) < 0.04 ? prev : { x: nx, y: ny }));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [travel]);

  const lookAt = useCallback((target: GazeTarget) => {
    targetRef.current = target;
    if (target === "rest") setOffset({ x: 0, y: 0 });
  }, []);

  return { faceRef, lookAt, offset };
}
