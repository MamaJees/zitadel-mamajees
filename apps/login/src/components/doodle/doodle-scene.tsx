import type { ComponentType } from "react";
import * as I from "./doodle-icons";

type Entry = [ComponentType<{ className?: string }>, string];

const BLUE = "doodle-tone-blue";
const CORAL = "doodle-tone-coral";
const INK = "doodle-tone-ink";
const TILT = ["-rotate-6", "rotate-6", "-rotate-3", "rotate-3"];

// Flattened order: [0..5] = left column, [6..11] = right column.
// Mobile shows [0..2] at the top and [6..8] at the bottom.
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

function Items({ list }: { list: Entry[] }) {
  return (
    <>
      {list.map(([Icon, tone], i) => (
        <span
          key={i}
          className={`doodle-float doodle-scene-item ${tone} ${TILT[i % TILT.length]} h-12 w-12 lg:h-20 lg:w-20`}
          style={{ animationDelay: `${i * 0.35}s` }}
        >
          <Icon />
        </span>
      ))}
    </>
  );
}

function Layer({ items }: { items: Entry[] }) {
  return (
    <>
      {/* Mobile and tablet: a strip above and below the card. */}
      <div className="absolute inset-x-0 top-2 flex justify-around px-4 lg:hidden">
        <Items list={items.slice(0, 3)} />
      </div>
      <div className="absolute inset-x-0 bottom-2 flex justify-around px-4 lg:hidden">
        <Items list={items.slice(6, 9)} />
      </div>
      {/* Desktop: columns in the side margins. */}
      <div className="absolute inset-y-24 left-6 hidden flex-col justify-between lg:flex xl:left-12">
        <Items list={items.slice(0, 6)} />
      </div>
      <div className="absolute inset-y-24 right-6 hidden flex-col justify-between lg:flex xl:right-12">
        <Items list={items.slice(6, 12)} />
      </div>
    </>
  );
}

/** Background doodles. Light mode uses the sun and pencils; dark mode uses moon and stars. */
export function DoodleScene() {
  return (
    <div aria-hidden className="doodle-scene pointer-events-none absolute inset-0 overflow-hidden">
      <div className="dark:hidden">
        <Layer items={LIGHT} />
      </div>
      <div className="hidden dark:block">
        <Layer items={DARK} />
      </div>
    </div>
  );
}
