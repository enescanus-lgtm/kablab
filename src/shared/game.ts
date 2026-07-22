/** Pure game helpers — no DOM. Safe to reuse in React Native. */

export const DICE_MIN = 0;
export const DICE_MAX = 3;
export const ROUND_SECONDS = 60;

export type DicePair = [number, number];

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function rollDie(): number {
  return randomInt(DICE_MIN, DICE_MAX);
}

export function rollDice(): DicePair {
  return [rollDie(), rollDie()];
}

export function diceTotal(dice: DicePair): number {
  return dice[0] + dice[1];
}

export function pickRandomCategory<T>(categories: readonly T[], exclude?: T): T {
  if (categories.length === 0) {
    throw new Error("No categories available");
  }
  if (categories.length === 1) {
    return categories[0];
  }

  let next = categories[randomInt(0, categories.length - 1)];
  while (exclude !== undefined && next === exclude) {
    next = categories[randomInt(0, categories.length - 1)];
  }
  return next;
}

export function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
