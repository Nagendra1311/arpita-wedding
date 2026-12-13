export type FireworkStyle =
  | "willow"
  | "chrysanthemum"
  | "peony"
  | "palm"
  | "ring"
  | "doubleBurst";

export type BurstZone = "left" | "right" | "upperSky" | "wide";

export interface FireworkColorSpec {
  core: string;
  mid: string;
  tail: string;
}

// Controlled Luxury Wedding Fireworks Palette (No neon/rainbow)
export const ROYAL_FIREWORK_COLORS: FireworkColorSpec[] = [
  { core: "#FFF8DC", mid: "#FDE68A", tail: "#D4AF37" }, // Warm White -> Champagne Gold -> Metallic Gold
  { core: "#FFF8DC", mid: "#FFB347", tail: "#B8860B" }, // Warm White -> Golden Amber -> Antique Gold
  { core: "#FFF8DC", mid: "#E5B85C", tail: "#D4AF37" }, // Warm White -> Antique Gold -> Metallic Gold
  { core: "#FFF8DC", mid: "#E8B4A0", tail: "#D4AF37" }, // Warm White -> Soft Rose Gold -> Metallic Gold
];

export interface PatternPreset {
  style: FireworkStyle;
  desktopSparks: number;
  mobileSparks: number;
  speedMin: number;
  speedMax: number;
  gravity: number;
  drag: number;
  trailLength: number;
  decayMin: number;
  decayMax: number;
  sizeMin: number;
  sizeMax: number;
  sparkleChance: number;
}

export const FIREWORK_PATTERNS: Record<FireworkStyle, PatternPreset> = {
  willow: {
    style: "willow",
    desktopSparks: 145,
    mobileSparks: 72,
    speedMin: 110,
    speedMax: 295,
    gravity: 138,
    drag: 0.962,
    trailLength: 16,
    decayMin: 0.31,
    decayMax: 0.44,
    sizeMin: 1.5,
    sizeMax: 2.6,
    sparkleChance: 0.25,
  },
  chrysanthemum: {
    style: "chrysanthemum",
    desktopSparks: 165,
    mobileSparks: 82,
    speedMin: 155,
    speedMax: 345,
    gravity: 88,
    drag: 0.958,
    trailLength: 12,
    decayMin: 0.42,
    decayMax: 0.58,
    sizeMin: 1.4,
    sizeMax: 2.5,
    sparkleChance: 0.35,
  },
  peony: {
    style: "peony",
    desktopSparks: 130,
    mobileSparks: 68,
    speedMin: 125,
    speedMax: 310,
    gravity: 96,
    drag: 0.955,
    trailLength: 9,
    decayMin: 0.45,
    decayMax: 0.62,
    sizeMin: 1.6,
    sizeMax: 2.8,
    sparkleChance: 0.2,
  },
  palm: {
    style: "palm",
    desktopSparks: 115,
    mobileSparks: 62,
    speedMin: 170,
    speedMax: 325,
    gravity: 125,
    drag: 0.964,
    trailLength: 14,
    decayMin: 0.36,
    decayMax: 0.52,
    sizeMin: 1.8,
    sizeMax: 3.1,
    sparkleChance: 0.45,
  },
  ring: {
    style: "ring",
    desktopSparks: 120,
    mobileSparks: 64,
    speedMin: 215,
    speedMax: 255,
    gravity: 78,
    drag: 0.956,
    trailLength: 10,
    decayMin: 0.46,
    decayMax: 0.6,
    sizeMin: 1.5,
    sizeMax: 2.4,
    sparkleChance: 0.22,
  },
  doubleBurst: {
    style: "doubleBurst",
    desktopSparks: 140,
    mobileSparks: 74,
    speedMin: 150,
    speedMax: 335,
    gravity: 92,
    drag: 0.958,
    trailLength: 11,
    decayMin: 0.42,
    decayMax: 0.58,
    sizeMin: 1.5,
    sizeMax: 2.6,
    sparkleChance: 0.38,
  },
};
