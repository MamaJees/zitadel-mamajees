"use client";

import { RoughFilters } from "./rough-filters";

const stroke = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 2.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  pathLength: 1,
};

function Cat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 48" width="64" height="48" aria-hidden>
      <path {...stroke} d="M12 34c2-10 10-18 20-18s18 8 20 18" />
      <path {...stroke} d="M20 18l-4-12 10 8M44 18l4-12-10 8" />
      <path {...stroke} d="M28 28v2M36 28v2" />
      <path {...stroke} d="M30 34c2 2 4 2 6 0" />
      <path {...stroke} d="M48 30c6 2 10 6 10 10" />
    </svg>
  );
}

function Sun({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" width="72" height="72" aria-hidden>
      <circle {...stroke} cx="32" cy="32" r="10" />
      <path {...stroke} d="M32 8v8M32 48v8M8 32h8M48 32h8M14 14l6 6M44 44l6 6M14 50l6-6M44 20l6-6" />
    </svg>
  );
}

function Moon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" width="64" height="64" aria-hidden>
      <path {...stroke} d="M40 12a20 20 0 1 0 12 34 16 16 0 1 1-12-34z" />
    </svg>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 40" width="96" height="48" aria-hidden>
      <path {...stroke} d="M12 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      <path {...stroke} d="M42 10l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" />
      <path {...stroke} d="M66 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
    </svg>
  );
}

export function HeadingSquiggle() {
  return (
    <svg className="doodle-squiggle doodle-draw" viewBox="0 0 160 16" aria-hidden>
      <path d="M4 10c18-8 36 8 54 0s36 8 54 0 36 8 44-2" />
    </svg>
  );
}

/** Light: sun + cats. Dark: moon, stars + cats. */
export function DoodleDecorations() {
  return (
    <>
      <RoughFilters />
      <div className="doodle-decor doodle-float -left-2 -top-6 hidden md:block dark:hidden" aria-hidden>
        <Sun className="doodle-boil doodle-draw" />
      </div>
      <div className="doodle-decor doodle-float -right-3 top-8 hidden md:block dark:hidden" aria-hidden>
        <Cat className="doodle-boil doodle-draw" />
      </div>
      <div className="doodle-decor doodle-float -left-3 -top-4 hidden dark:md:block" aria-hidden>
        <Moon className="doodle-boil doodle-draw" />
      </div>
      <div className="doodle-decor doodle-twinkle right-0 -top-2 hidden dark:md:block" aria-hidden>
        <Stars className="doodle-boil doodle-draw" />
      </div>
      <div className="doodle-decor doodle-float -right-2 bottom-4 hidden dark:md:block" aria-hidden>
        <Cat className="doodle-boil doodle-draw" />
      </div>
      <div className="doodle-decor doodle-float left-2 bottom-2 md:hidden" aria-hidden>
        <Cat className="doodle-boil doodle-draw h-8 w-10" />
      </div>
    </>
  );
}
