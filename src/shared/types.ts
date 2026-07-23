export type Player = {
  id: string;
  name: string;
  losses: number;
};

export type AppScreen = "tutorial" | "setup" | "playing" | "boom";

export type RoundPhase = "idle" | "ready" | "running";

/** What the UI should gently highlight next */
export type GuideTarget = "category" | "dice" | "bomb" | "next" | null;
