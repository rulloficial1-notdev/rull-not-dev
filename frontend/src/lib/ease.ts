export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_EMPHASIZED = [0.2, 0, 0, 1] as const;

export const SPRING_PRESS = {
  type: "spring",
  stiffness: 500,
  damping: 30,
  mass: 0.6,
} as const;

export const SPRING_SWAP = {
  type: "spring",
  stiffness: 460,
  damping: 30,
  mass: 0.55,
} as const;

export const SPRING_PANEL = {
  type: "spring",
  stiffness: 420,
  damping: 40,
  mass: 0.5,
} as const;

export const SPRING_LAYOUT = {
  type: "spring",
  stiffness: 360,
  damping: 32,
  mass: 0.6,
} as const;

export const SPRING_MOUSE = {
  stiffness: 200,
  damping: 15,
  mass: 0.3,
} as const;

export const SPRING_BOUNCE = {
  type: "spring",
  stiffness: 300,
  damping: 18,
  mass: 0.8,
} as const;

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 180,
  damping: 24,
  mass: 1.0,
} as const;

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 600,
  damping: 35,
  mass: 0.5,
} as const;

export const SPRING_FLOAT = {
  type: "spring",
  stiffness: 120,
  damping: 14,
  mass: 0.8,
} as const;
