"use client";

// Root `@mamajees/sketchbook` types omit food doodles (runtime still exports them).
// Typed surface is `food` on the `/icons` subpath.
import { food } from "@mamajees/sketchbook/icons";
import { useEffect, useState, type ComponentType } from "react";

const {
  Cloud,
  Coffee,
  Croissant,
  Cupcake,
  Donut,
  Fork,
  IceCream,
  Moon,
  Paintbrush,
  Palette,
  PaperPlane,
  Pen,
  Pencil,
  Pizza,
  Ruler,
  ShootingStar,
  Sparkles,
  Spiral,
  Spoon,
  Stars,
  StickyNote,
  Sun,
  Whisk,
} = food;

type Entry = [ComponentType<{ className?: string }>, string];
type Slot = { top?: string; bottom?: string; left?: string; right?: string };
type Placed = { iconIdx: number; dx: number; dy: number; rot: number; scale: number; delay: number };

const ACCENT = "sketch-tone-accent";
const CORAL = "sketch-tone-coral";
const INK = "sketch-tone-ink";
const SUN_TONE = "sketch-tone-sun";

const LIGHT: Entry[] = [
  [Sun, SUN_TONE],
  [Pencil, ACCENT],
  [Coffee, CORAL],
  [Paintbrush, ACCENT],
  [Pizza, CORAL],
  [Whisk, INK],
  [Pen, ACCENT],
  [Palette, CORAL],
  [StickyNote, INK],
  [PaperPlane, ACCENT],
  [IceCream, CORAL],
  [Spoon, INK],
  [Croissant, CORAL],
  [Cupcake, CORAL],
  [Fork, INK],
  [Ruler, ACCENT],
  [Cloud, ACCENT],
  [Spiral, INK],
  [Donut, CORAL],
  [Sparkles, SUN_TONE],
];

const DARK: Entry[] = [
  [Moon, ACCENT],
  [Stars, ACCENT],
  [Pencil, ACCENT],
  [Paintbrush, ACCENT],
  [Donut, CORAL],
  [Whisk, INK],
  [ShootingStar, ACCENT],
  [Sparkles, ACCENT],
  [Pen, ACCENT],
  [StickyNote, INK],
  [PaperPlane, ACCENT],
  [IceCream, CORAL],
  [Croissant, CORAL],
  [Cupcake, CORAL],
  [Fork, INK],
  [Ruler, ACCENT],
  [Cloud, INK],
  [Spiral, ACCENT],
  [Coffee, CORAL],
  [Spoon, INK],
];

// 20 scattered anchor zones in the desktop side margins (clear of the center card & bottom-right controls).
const DESKTOP_SLOTS: Slot[] = [
  { top: "5%", left: "3%" },
  { top: "13%", left: "15%" },
  { top: "24%", left: "5%" },
  { top: "33%", left: "18%" },
  { top: "44%", left: "3%" },
  { top: "53%", left: "14%" },
  { top: "64%", left: "5%" },
  { top: "73%", left: "17%" },
  { top: "84%", left: "4%" },
  { top: "90%", left: "16%" },
  { top: "5%", right: "16%" },
  { top: "13%", right: "4%" },
  { top: "24%", right: "17%" },
  { top: "34%", right: "5%" },
  { top: "45%", right: "18%" },
  { top: "55%", right: "4%" },
  { top: "65%", right: "16%" },
  { top: "74%", right: "5%" },
  { top: "82%", right: "22%" },
  { top: "18%", right: "24%" },
];

// 8 compact scattered slots above and below the card on mobile/tablet.
const MOBILE_SLOTS: Slot[] = [
  { top: "1%", left: "6%" },
  { top: "2%", left: "31%" },
  { top: "1%", right: "31%" },
  { top: "2%", right: "6%" },
  { bottom: "1%", left: "6%" },
  { bottom: "2%", left: "31%" },
  { bottom: "1%", right: "31%" },
  { bottom: "2%", right: "6%" },
];

function initialPlacement(count: number): Placed[] {
  return Array.from({ length: count }, (_, i) => ({
    iconIdx: i,
    dx: 0,
    dy: 0,
    rot: ((i % 4) - 1.5) * 8,
    scale: 1,
    delay: i * 0.2,
  }));
}

function randomizePlacement(count: number, poolSize: number): Placed[] {
  const order = Array.from({ length: poolSize }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return Array.from({ length: count }, (_, idx) => ({
    iconIdx: order[idx % poolSize],
    dx: Math.round((Math.random() - 0.5) * 28),
    dy: Math.round((Math.random() - 0.5) * 24),
    rot: Math.round((Math.random() - 0.5) * 44),
    scale: Number((0.8 + Math.random() * 0.4).toFixed(2)),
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
              style={{ ...slot, transform: `translate(${p.dx / 3}px, ${p.dy / 4}px) rotate(${p.rot}deg) scale(${p.scale})` }}
            >
              <span
                className={`sketch-float sketch-scene-item ${tone} block h-10 w-10`}
                style={{ animationDelay: `${p.delay}s` }}
              >
                <Icon className="doodle-icon h-full w-full" />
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
                className={`sketch-float sketch-scene-item ${tone} block h-14 w-14 xl:h-16 xl:w-16`}
                style={{ animationDelay: `${p.delay}s` }}
              >
                <Icon className="doodle-icon h-full w-full" />
              </span>
            </span>
          );
        })}
      </div>
    </>
  );
}

/** Background doodles with randomized placement using @mamajees/sketchbook icons. */
export function LoginSketchScene() {
  const [desktop, setDesktop] = useState<Placed[]>(() => initialPlacement(DESKTOP_SLOTS.length));
  const [mobile, setMobile] = useState<Placed[]>(() => initialPlacement(MOBILE_SLOTS.length));

  useEffect(() => {
    setDesktop(randomizePlacement(DESKTOP_SLOTS.length, LIGHT.length));
    setMobile(randomizePlacement(MOBILE_SLOTS.length, LIGHT.length));
  }, []);

  return (
    <div aria-hidden className="sketch-scene pointer-events-none absolute inset-0 overflow-hidden">
      <div className="dark:hidden">
        <Layer items={LIGHT} desktop={desktop} mobile={mobile} />
      </div>
      <div className="hidden dark:block">
        <Layer items={DARK} desktop={desktop} mobile={mobile} />
      </div>
    </div>
  );
}
