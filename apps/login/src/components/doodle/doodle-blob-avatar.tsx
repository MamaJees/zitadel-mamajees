"use client";

import { useTheme } from "next-themes";
import { getDoodleBlobTraits } from "./doodle-blob-traits";

type Size = "small" | "base" | "large";

type Props = {
  loginName: string;
  name?: string | null;
  size?: Size;
  className?: string;
  /** Show tiny initials badge (default true). */
  badge?: boolean;
};

const SIZE_PX: Record<Size, number> = {
  small: 32,
  base: 38,
  large: 80,
};

function initials(name: string | null | undefined, loginName: string) {
  if (name) {
    const split = name.split(" ");
    return (split[0].charAt(0) + (split[1] ? split[1].charAt(0) : "")).toUpperCase();
  }
  return loginName.charAt(0).toUpperCase();
}

/** Small sketchbook blob face for list/pill avatars (idle only). */
export function DoodleBlobAvatar({ loginName, name, size = "base", className = "", badge = true }: Props) {
  const { resolvedTheme } = useTheme();
  const traits = getDoodleBlobTraits(loginName);
  const dark = resolvedTheme === "dark";
  const fill = dark ? traits.color[700] : traits.color[300];
  const stroke = dark ? traits.color[200] : traits.color[900];
  const px = SIZE_PX[size];
  const eyeY = 28;
  const leftX = 32 - traits.eyeGap / 2;
  const rightX = 32 + traits.eyeGap / 2;

  return (
    <div
      className={`doodle-blob-avatar pointer-events-none relative flex flex-shrink-0 items-center justify-center ${className}`}
      style={{ width: px, height: px }}
      aria-hidden
    >
      <svg viewBox="0 0 64 64" width={px} height={px} className="doodle-blob-svg overflow-visible">
        <path
          d={traits.path}
          fill={fill}
          stroke={stroke}
          strokeWidth={2.25}
          strokeLinejoin="round"
          className="doodle-blob-body"
        />
        {traits.cheek && (
          <>
            <circle cx={leftX - 4} cy={eyeY + 8} r={2.2} fill={dark ? "#e0603f66" : "#e0603f55"} />
            <circle cx={rightX + 4} cy={eyeY + 8} r={2.2} fill={dark ? "#e0603f66" : "#e0603f55"} />
          </>
        )}
        <g className="doodle-blob-eyes">
          <ellipse cx={leftX} cy={eyeY} rx={4.2} ry={4.6} fill="#fbfaf7" stroke={stroke} strokeWidth={1.5} />
          <ellipse cx={rightX} cy={eyeY} rx={4.2} ry={4.6} fill="#fbfaf7" stroke={stroke} strokeWidth={1.5} />
          <circle cx={leftX} cy={eyeY + 0.4} r={traits.pupilSize} fill={stroke} className="doodle-blob-pupil" />
          <circle cx={rightX} cy={eyeY + 0.4} r={traits.pupilSize} fill={stroke} className="doodle-blob-pupil" />
        </g>
        {traits.mouth === "smile" && (
          <path d="M26 40c2.5 4 9.5 4 12 0" fill="none" stroke={stroke} strokeWidth={1.75} strokeLinecap="round" />
        )}
        {traits.mouth === "flat" && (
          <path d="M27 41h10" fill="none" stroke={stroke} strokeWidth={1.75} strokeLinecap="round" />
        )}
        {traits.mouth === "o" && <ellipse cx={32} cy={41} rx={3} ry={2.4} fill="none" stroke={stroke} strokeWidth={1.75} />}
      </svg>
      {badge && size !== "large" && (
        <span
          className="doodle-blob-badge absolute -right-0.5 -bottom-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-sm px-0.5 text-[8px] leading-none font-bold uppercase"
          style={{ background: stroke, color: fill }}
        >
          {initials(name, loginName).slice(0, 2)}
        </span>
      )}
    </div>
  );
}
