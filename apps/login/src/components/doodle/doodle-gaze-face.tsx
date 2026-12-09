"use client";

import { useTheme } from "next-themes";
import type { Ref } from "react";
import { getDoodleBlobTraits } from "./doodle-blob-traits";

type Props = {
  loginName: string;
  size?: number;
  /** Pupil offset in viewBox units from useDoodleGaze. */
  offset?: { x: number; y: number };
  /** Look-away / sleepy lids when password is revealed. */
  sleepy?: boolean;
  faceRef?: Ref<HTMLDivElement>;
  className?: string;
};

/** Large interactive doodle face for field companions. */
export function DoodleGazeFace({
  loginName,
  size = 112,
  offset = { x: 0, y: 0 },
  sleepy = false,
  faceRef,
  className = "",
}: Props) {
  const { resolvedTheme } = useTheme();
  const traits = getDoodleBlobTraits(loginName);
  const dark = resolvedTheme === "dark";
  const fill = dark ? traits.color[700] : traits.color[300];
  const stroke = dark ? traits.color[200] : traits.color[900];
  const eyeY = 28;
  const leftX = 32 - traits.eyeGap / 2;
  const rightX = 32 + traits.eyeGap / 2;
  const px = offset.x;
  const py = sleepy ? 1.2 : offset.y;

  return (
    <div
      ref={faceRef}
      className={`doodle-gaze-face mx-auto ${sleepy ? "doodle-gaze-sleepy" : ""} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 64 64" width={size} height={size} className="doodle-blob-svg overflow-visible">
        <path
          d={traits.path}
          fill={fill}
          stroke={stroke}
          strokeWidth={2.4}
          strokeLinejoin="round"
          className="doodle-blob-body"
        />
        {traits.cheek && (
          <>
            <circle cx={leftX - 5} cy={eyeY + 9} r={2.6} fill={dark ? "#e0603f66" : "#e0603f55"} />
            <circle cx={rightX + 5} cy={eyeY + 9} r={2.6} fill={dark ? "#e0603f66" : "#e0603f55"} />
          </>
        )}
        <g className="doodle-blob-eyes">
          <ellipse cx={leftX} cy={eyeY} rx={5} ry={sleepy ? 2.2 : 5.2} fill="#fbfaf7" stroke={stroke} strokeWidth={1.6} />
          <ellipse cx={rightX} cy={eyeY} rx={5} ry={sleepy ? 2.2 : 5.2} fill="#fbfaf7" stroke={stroke} strokeWidth={1.6} />
          {!sleepy && (
            <>
              <circle cx={leftX + px} cy={eyeY + py} r={traits.pupilSize + 0.4} fill={stroke} />
              <circle cx={rightX + px} cy={eyeY + py} r={traits.pupilSize + 0.4} fill={stroke} />
              <circle cx={leftX + px - 0.8} cy={eyeY + py - 0.9} r={0.7} fill="#fbfaf7" />
              <circle cx={rightX + px - 0.8} cy={eyeY + py - 0.9} r={0.7} fill="#fbfaf7" />
            </>
          )}
          {sleepy && (
            <>
              <path
                d={`M${leftX - 4} ${eyeY} Q${leftX} ${eyeY + 2} ${leftX + 4} ${eyeY}`}
                fill="none"
                stroke={stroke}
                strokeWidth={1.6}
                strokeLinecap="round"
              />
              <path
                d={`M${rightX - 4} ${eyeY} Q${rightX} ${eyeY + 2} ${rightX + 4} ${eyeY}`}
                fill="none"
                stroke={stroke}
                strokeWidth={1.6}
                strokeLinecap="round"
              />
            </>
          )}
        </g>
        {traits.mouth === "smile" && !sleepy && (
          <path d="M25 42c3 5 11 5 14 0" fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" />
        )}
        {(traits.mouth === "flat" || sleepy) && (
          <path d="M26 42h12" fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" />
        )}
        {traits.mouth === "o" && !sleepy && (
          <ellipse cx={32} cy={43} rx={3.4} ry={2.8} fill="none" stroke={stroke} strokeWidth={2} />
        )}
      </svg>
    </div>
  );
}
