export type Player = {
  id: string;
  name: string;
  losses: number;
};

export type AppScreen = "setup" | "playing" | "boom" | "tally";

export type RoundPhase = "idle" | "ready" | "running";
