"use client";

import { AnimatedCat } from "./animated-cat";

/** Card-level doodles: washi tape on two corners plus the cat perched on the top-right. */
export function DoodleDecorations() {
  return (
    <>
      <span aria-hidden className="doodle-tape -top-3 left-6 -rotate-6" />
      <span aria-hidden className="doodle-tape right-8 -bottom-3 rotate-3" />
      <AnimatedCat className="absolute z-10 -top-14 right-0 h-24 w-24 md:-top-6 md:-right-6 md:h-40 md:w-40 xl:-right-20 xl:h-44 xl:w-44" />
    </>
  );
}

export function HeadingSquiggle() {
  return (
    <svg className="doodle-squiggle doodle-draw" viewBox="0 0 160 16" aria-hidden>
      <path pathLength={1} d="M4 10c18-8 36 8 54 0s36 8 54 0 36 8 44-2" />
    </svg>
  );
}
