import { ColorShade, getColorHash, hashCode } from "@/helpers/colors";

export type BlobVariant = 0 | 1 | 2;

export type DoodleBlobTraits = {
  seed: string;
  variant: BlobVariant;
  eyeGap: number;
  pupilSize: number;
  mouth: "smile" | "flat" | "o";
  cheek: boolean;
  color: ColorShade;
  /** SVG path for the blob silhouette (viewBox 0 0 64 64). */
  path: string;
};

const PATHS: Record<BlobVariant, string> = {
  0: "M32 6c12-2 24 8 26 20 2 14-6 28-20 30-12 2-26-6-28-18-2-14 8-30 22-32z",
  1: "M30 8c14-4 26 6 28 18 3 16-8 28-22 30-14 2-24-10-26-22C8 20 16 10 30 8z",
  2: "M34 7c10-1 22 10 23 22 1 13-9 26-22 28-14 2-24-8-26-20-2-13 12-29 25-30z",
};

/** Deterministic doodle face traits for a login identity. */
export function getDoodleBlobTraits(seed: string): DoodleBlobTraits {
  const key = seed || "anonymous";
  const h = hashCode(key);
  const variant = (h % 3) as BlobVariant;
  const eyeGap = 10 + (h % 5);
  const pupilSize = 2.2 + ((h >>> 4) % 10) / 10;
  const mouthRoll = (h >>> 8) % 3;
  const mouth: DoodleBlobTraits["mouth"] = mouthRoll === 0 ? "smile" : mouthRoll === 1 ? "flat" : "o";
  const cheek = ((h >>> 12) & 1) === 1;
  return {
    seed: key,
    variant,
    eyeGap,
    pupilSize,
    mouth,
    cheek,
    color: getColorHash(key),
    path: PATHS[variant],
  };
}
