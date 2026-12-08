"use client";

import { useEffect, useState, type ComponentType } from "react";
import * as I from "./doodle-icons";

type Entry = [ComponentType<{ className?: string }>, string];
type Slot = { top?: string; bottom?: string; left?: string; right?: string };
type Placed = { iconIdx: number; dx: number; dy: number; rot: number; scale: number; delay: number };

const BLUE = "doodle-tone-blue";
const CORAL = "doodle-tone-coral";
const INK = "doodle-tone-ink";

const LIGHT: Entry[] = [
  [I.Sun, BLUE],
  [I.Pencil, BLUE],
  [I.Coffee, CORAL],
  [I.Paintbrush, BLUE],
  [I.Pizza, CORAL],
  [I.Whisk, INK],
  [I.Pen, BLUE],
  [I.Palette, CORAL],
  [I.StickyNote, INK],
  [I.PaperPlane, BLUE],
  [I.IceCream, CORAL],
  [I.Spoon, INK],
];

const DARK: Entry[] = [
  [I.Moon, BLUE],
  [I.Stars, BLUE],
  [I.Pencil, BLUE],
  [I.Paintbrush, BLUE],
  [I.Donut, CORAL],
  [I.Whisk, INK],
  [I.ShootingStar, BLUE],
  [I.Sparkles, BLUE],
  [I.Pen, BLUE],
  [I.StickyNote, INK],
  [I.PaperPlane, BLUE],
  [I.IceCream, CORAL],
];

// Scattered anchor zones in the desktop side margins (never behind the center card).
const DESKTOP_SLOTS: Slot[] = [
  { top: "7%", left: "5%" },
  { top: "22%", left: "16%" },
  { top: "39%", left: "4%" },
  { top: "55%", left: "15%" },
  { top: "71%", left: "6%" },
  { top: "84%", left: "17%" },
  { top: "8%", right: "15%" },
  { top: "23%", right: "4%" },
  { top: "40%", right: "16%" },
  { top: "57%", right: "5%" },
  { top: "73%", right: "17%" },
  { top: "85%", right: "6%" },
];

// Scattered anchor zones above and below the card on mobile/tablet.
const MOBILE_SLOTS: Slot[] = [
  { top: "1.5%", left: "8%" },
  { top: "3%", left: "44%" },
  { top: "1%", right: "10%" },
  { bottom: "2%", left: "10%" },
  { bottom: "1%", left: "45%" },
  { bottom: "3%", right: "9%" },
];

function initialPlacement(count: number): Placed[] {
  return Array.from({ length: count }, (_, i) => ({
    iconIdx: i,
    dx: 0,
    dy: 0,
    rot: ((i % 4) - 1.5) * 8,
    scale: 1,
    delay: i * 0.25,
  }));
}

function randomizePlacement(count: number): Placed[] {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map((iconIdx) => ({
    iconIdx,
    dx: Math.round((Math.random() - 0.5) * 32),
    dy: Math.round((Math.random() - 0.5) * 28),
    rot: Math.round((Math.random() - 0.5) * 36),
    scale: Number((0.85 + Math.random() * 0.3).toFixed(2)),
    delay: Number((Math.random() * 2.5).toFixed(2)),
  }));
}

function Layer({ items, desktop, mobile }: { items: Entry[]; desktop: Placed[]; mobile: Placed[] }) {
  return (
    <>
      <div className="lg:hidden">
        {MOBILE_SLOTS.map((slot, i) => {
          const p = mobile[i];
          const [Icon, tone] = items[p.iconIdx % items.length];
          return (
            <span
              key={i}
              className="absolute"
              style={{ ...slot, transform: `translate(${p.dx / 2}px, ${p.dy / 3}px) rotate(${p.rot}deg) scale(${p.scale})` }}
            >
              <span
                className={`doodle-float doodle-scene-item ${tone} block h-12 w-12`}
                style={{ animationDelay: `${p.delay}s` }}
              >
                <Icon />
              </span>
            </span>
          );
        })}
      </div>
      <div className="hidden lg:block">
        {DESKTOP_SLOTS.map((slot, i) => {
          const p = desktop[i];
          const [Icon, tone] = items[p.iconIdx % items.length];
          return (
            <span
              key={i}
              className="absolute"
              style={{ ...slot, transform: `translate(${p.dx}px, ${p.dy}px) rotate(${p.rot}deg) scale(${p.scale})` }}
            >
              <span
                className={`doodle-float doodle-scene-item ${tone} block h-16 w-16 xl:h-20 xl:w-20`}
                style={{ animationDelay: `${p.delay}s` }}
              >
                <Icon />
              </span>
            </span>
          );
        })}
      </div>
    </>
  );
}

/** Background doodles with randomized placement and boiling-line squiggle. */
export function DoodleScene() {
  const [desktop, setDesktop] = useState<Placed[]>(() => initialPlacement(DESKTOP_SLOTS.length));
  const [mobile, setMobile] = useState<Placed[]>(() => initialPlacement(MOBILE_SLOTS.length));

  useEffect(() => {
    setDesktop(randomizePlacement(DESKTOP_SLOTS.length));
    setMobile(randomizePlacement(MOBILE_SLOTS.length));
  }, []);

  return (
    <div aria-hidden className="doodle-scene pointer-events-none absolute inset-0 overflow-hidden">
      <div className="dark:hidden">
        <Layer items={LIGHT} desktop={desktop} mobile={mobile} />
      </div>
      <div className="hidden dark:block">
        <Layer items={DARK} desktop={desktop} mobile={mobile} />
      </div>
    </div>
  );
}
