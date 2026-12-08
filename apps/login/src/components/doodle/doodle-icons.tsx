import type { ReactNode } from "react";

type IconProps = { className?: string };

// Hand-drawn line icons on a 64x64 grid. Stroke colour comes from `currentColor`.
const icon = (children: ReactNode) =>
  function Icon({ className = "" }: IconProps) {
    return (
      <svg
        viewBox="0 0 64 64"
        className={`h-full w-full ${className}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {children}
      </svg>
    );
  };

// Four-point rounded sparkle centred on 0,0; placed with translate/scale.
const SPARKLE = "M0 -10C1 -3 3 -1 10 0C3 1 1 3 0 10C-1 3 -3 1 -10 0C-3 -1 -1 -3 0 -10Z";
const sparkle = (x: number, y: number, s: number) => <path d={SPARKLE} transform={`translate(${x} ${y}) scale(${s})`} />;

export const Sun = icon(
  <>
    <circle cx="32" cy="32" r="10" />
    <path d="M32 8v8M32 48v8M8 32h8M48 32h8M14 14l6 6M44 44l6 6M14 50l6-6M44 20l6-6" />
  </>,
);

export const Moon = icon(<path d="M40 12a20 20 0 1 0 12 34 16 16 0 1 1-12-34z" />);

export const Stars = icon(
  <>
    {sparkle(30, 32, 1.6)}
    {sparkle(12, 14, 0.8)}
    {sparkle(50, 14, 1)}
    {sparkle(16, 50, 0.7)}
  </>,
);

export const ShootingStar = icon(
  <>
    <path d="M8 44Q24 38 38 22" />
    <path d="M6 34h8M10 52h7" />
    {sparkle(46, 16, 1.6)}
  </>,
);

export const Sparkles = icon(
  <>
    {sparkle(20, 22, 1.4)}
    {sparkle(46, 40, 1.8)}
    {sparkle(30, 52, 0.8)}
  </>,
);

export const Pencil = icon(
  <g transform="rotate(40 32 32)">
    <path d="M26 14h12v30l-6 8-6-8z" />
    <path d="M26 20h12M26 40h12M26 14l2-6h8l2 6" />
  </g>,
);

export const Pen = icon(
  <g transform="rotate(40 32 32)">
    <path d="M27 14h10v30l-5 8-5-8z" />
    <path d="M27 44h10M30 14V8h4v6M32 52v2" />
  </g>,
);

export const Paintbrush = icon(
  <g transform="rotate(40 32 32)">
    <path d="M27 26c-2-6 0-12 5-18 5 6 7 12 5 18z" />
    <path d="M27 26h10v8H27zM29 34h6l-1 18h-4z" />
  </g>,
);

export const Palette = icon(
  <>
    <path d="M32 10C18 10 8 20 8 32c0 10 8 16 14 14 4-2 2-6 4-8 2-2 6-1 8 0 6 2 14-2 16-10 3-8-4-14-18-18z" />
    <circle cx="20" cy="26" r="2.5" />
    <circle cx="31" cy="20" r="2.5" />
    <circle cx="42" cy="26" r="2.5" />
    <circle cx="21" cy="40" r="2.5" />
  </>,
);

export const StickyNote = icon(
  <>
    <path d="M10 12h44v36l-8 8H10z" />
    <path d="M54 48H46v8M18 24h28M18 32h22M18 40h14" />
  </>,
);

export const PaperPlane = icon(
  <>
    <path d="M6 30L58 10L44 54L28 40Z" />
    <path d="M28 40L58 10M6 30l22 10M28 40v12l8-8" />
  </>,
);

export const Coffee = icon(
  <>
    <path d="M12 24h30v16a14 14 0 0 1-14 14h-2A14 14 0 0 1 12 40z" />
    <path d="M42 28h4a6 6 0 0 1 0 12h-4" />
    <path d="M20 12c-3 3 3 5 0 9M30 12c-3 3 3 5 0 9" />
  </>,
);

export const Pizza = icon(
  <>
    <path d="M8 20c16 6 32 6 48 0L32 56z" />
    <circle cx="26" cy="28" r="2.5" />
    <circle cx="37" cy="31" r="2.5" />
    <circle cx="31" cy="41" r="2" />
  </>,
);

export const Donut = icon(
  <>
    <circle cx="32" cy="32" r="22" />
    <circle cx="32" cy="32" r="7" />
    <path d="M22 14l3 2M42 16l-2 3M50 34l-3 1M14 38l3-1M40 50l1-3" />
  </>,
);

export const IceCream = icon(
  <>
    <path d="M18 30a14 14 0 0 1 28 0c0 4-4 5-7 3-3 3-11 3-14 0-3 2-7 1-7-3z" />
    <path d="M22 33l10 23 10-23M27 40l5 5M37 40l-5 5" />
  </>,
);

export const Whisk = icon(
  <>
    <path d="M28 40h8v14a4 4 0 0 1-8 0z" />
    <path d="M32 40c-9-4-12-14-8-28M32 40c9-4 12-14 8-28M32 40c-4-6-4-20 0-30M32 40c4-6 4-20 0-30" />
  </>,
);

export const Spoon = icon(
  <g transform="rotate(-20 32 32)">
    <ellipse cx="32" cy="16" rx="9" ry="12" />
    <path d="M32 28v30" />
  </g>,
);

export const Monitor = icon(
  <>
    <rect x="8" y="12" width="48" height="32" rx="4" />
    <path d="M24 52h16M32 44v8" />
  </>,
);

export const Croissant = icon(
  <>
    <path d="M10 38c4-14 14-20 22-20s18 6 22 20c-6 6-14 8-22 8s-16-2-22-8z" />
    <path d="M22 20l4 24M42 20l-4 24M14 30l4 12M50 30l-4 12" />
  </>,
);

export const Cupcake = icon(
  <>
    <path d="M16 32h32l-4 22H20z" />
    <path d="M14 32c0-8 6-12 10-12 2-6 14-6 16 0 4 0 10 4 10 12" />
    <circle cx="32" cy="12" r="3" />
    <path d="M26 32l2 22M38 32l-2 22" />
  </>,
);

export const Fork = icon(
  <g transform="rotate(20 32 32)">
    <path d="M24 10v16c0 5 4 8 8 8s8-3 8-8V10M29 10v14M35 10v14M32 34v22" />
  </g>,
);

export const Ruler = icon(
  <g transform="rotate(-30 32 32)">
    <rect x="22" y="8" width="20" height="48" rx="3" />
    <path d="M22 18h8M22 26h5M22 34h8M22 42h5M22 50h8" />
  </g>,
);

export const Cloud = icon(<path d="M18 44h30a10 10 0 0 0 2-19.8A14 14 0 0 0 22 20a11 11 0 0 0-4 24z" />);

export const Spiral = icon(<path d="M32 32c0-4 4-6 7-4 5 3 5 10 0 14-7 5-17 3-21-5-5-10-1-22 10-26 12-5 26 2 29 15" />);

export const Fingerprint = icon(
  <>
    <path d="M16 32c0-10 7-18 16-18s16 8 16 18c0 8-2 14-6 20" />
    <path d="M22 32c0-6 4.5-11 10-11s10 5 10 11c0 7-2 12-6 18" />
    <path d="M28 32c0-3 2-5 4-5s4 2 4 5c0 6-2 12-6 18" />
    <path d="M18 44c2-4 3-8 3-12" />
  </>,
);

export const PasswordKey = icon(
  <>
    <rect x="8" y="20" width="48" height="24" rx="6" />
    <circle cx="20" cy="32" r="2.5" fill="currentColor" />
    <circle cx="32" cy="32" r="2.5" fill="currentColor" />
    <circle cx="44" cy="32" r="2.5" fill="currentColor" />
    <path d="M50 14v36M46 14h8M46 50h8" />
  </>,
);
