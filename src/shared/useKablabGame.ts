"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORIES } from "./categories";
import {
  ROUND_SECONDS,
  diceTotal,
  pickRandomCategory,
  rollDice,
  type DicePair,
} from "./game";
import type { AppScreen, Player, RoundPhase } from "./types";

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 8;

function makePlayers(count: number, names: string[]): Player[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `p-${index + 1}`,
    name: names[index]?.trim() || `Oyuncu ${index + 1}`,
    losses: 0,
  }));
}

export function useKablabGame() {
  const [screen, setScreen] = useState<AppScreen>("setup");
  const [players, setPlayers] = useState<Player[]>([]);
  const [category, setCategory] = useState(() => pickRandomCategory(CATEGORIES));
  const [dice, setDice] = useState<DicePair>([0, 0]);
  const [hasRolled, setHasRolled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const [phase, setPhase] = useState<RoundPhase>("idle");
  const [isRolling, setIsRolling] = useState(false);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const spinRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const boomTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const clearSpin = useCallback(() => {
    if (spinRef.current) {
      clearInterval(spinRef.current);
      spinRef.current = null;
    }
  }, []);

  const clearBoomTimeout = useCallback(() => {
    if (boomTimeoutRef.current) {
      clearTimeout(boomTimeoutRef.current);
      boomTimeoutRef.current = null;
    }
  }, []);

  useEffect(
    () => () => {
      clearTimer();
      clearSpin();
      clearBoomTimeout();
    },
    [clearTimer, clearSpin, clearBoomTimeout],
  );

  const targetCount = hasRolled ? diceTotal(dice) : null;
  const activePlayer = players[activePlayerIndex] ?? null;

  const startGame = useCallback((count: number, names: string[]) => {
    const clamped = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, count));
    setPlayers(makePlayers(clamped, names));
    setCategory(pickRandomCategory(CATEGORIES));
    setDice([0, 0]);
    setHasRolled(false);
    setSecondsLeft(ROUND_SECONDS);
    setPhase("idle");
    setIsRolling(false);
    setActivePlayerIndex(0);
    setScreen("playing");
  }, []);

  const changeCategory = useCallback(() => {
    if (phase === "running" || screen !== "playing") return;
    setCategory((current) => pickRandomCategory(CATEGORIES, current));
  }, [phase, screen]);

  const roll = useCallback(() => {
    if (isRolling || phase === "running" || screen !== "playing") return;

    clearSpin();
    setIsRolling(true);
    setPhase("idle");
    setSecondsLeft(ROUND_SECONDS);

    let ticks = 0;
    spinRef.current = setInterval(() => {
      setDice(rollDice());
      ticks += 1;
      if (ticks >= 10) {
        clearSpin();
        const finalRoll = rollDice();
        setDice(finalRoll);
        setHasRolled(true);
        setIsRolling(false);
        setPhase("ready");
      }
    }, 60);
  }, [clearSpin, isRolling, phase, screen]);

  const startBomb = useCallback(() => {
    if (screen !== "playing") return;
    if (!hasRolled || isRolling || phase === "running") return;
    if (targetCount === 0) return;

    clearTimer();
    setSecondsLeft(ROUND_SECONDS);
    setPhase("running");
    setActivePlayerIndex(0);

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setPhase("idle");
          setScreen("boom");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer, hasRolled, isRolling, phase, screen, targetCount]);

  const nextPlayer = useCallback(() => {
    if (phase !== "running" || screen !== "playing" || players.length === 0) {
      return;
    }

    setActivePlayerIndex((current) => (current + 1) % players.length);

    // Fresh dice for the next person — timer keeps running
    clearSpin();
    setIsRolling(true);
    let ticks = 0;
    spinRef.current = setInterval(() => {
      setDice(rollDice());
      ticks += 1;
      if (ticks >= 8) {
        clearSpin();
        let finalRoll = rollDice();
        // Avoid a dead 0+0 turn mid-round
        while (diceTotal(finalRoll) === 0) {
          finalRoll = rollDice();
        }
        setDice(finalRoll);
        setHasRolled(true);
        setIsRolling(false);
      }
    }, 50);
  }, [clearSpin, phase, players.length, screen]);

  const goToTally = useCallback(() => {
    clearBoomTimeout();
    setScreen("tally");
  }, [clearBoomTimeout]);

  useEffect(() => {
    if (screen !== "boom") return;
    boomTimeoutRef.current = setTimeout(() => {
      setScreen("tally");
    }, 2200);
    return () => clearBoomTimeout();
  }, [screen, clearBoomTimeout]);

  const assignLoss = useCallback((playerId: string) => {
    setPlayers((current) =>
      current.map((player) =>
        player.id === playerId
          ? { ...player, losses: player.losses + 1 }
          : player,
      ),
    );

    clearTimer();
    clearSpin();
    setCategory((current) => pickRandomCategory(CATEGORIES, current));
    setDice([0, 0]);
    setHasRolled(false);
    setSecondsLeft(ROUND_SECONDS);
    setPhase("idle");
    setIsRolling(false);
    setActivePlayerIndex(0);
    setScreen("playing");
  }, [clearSpin, clearTimer]);

  const backToSetup = useCallback(() => {
    clearTimer();
    clearSpin();
    clearBoomTimeout();
    setPlayers([]);
    setScreen("setup");
    setPhase("idle");
    setHasRolled(false);
    setDice([0, 0]);
    setSecondsLeft(ROUND_SECONDS);
    setIsRolling(false);
    setActivePlayerIndex(0);
  }, [clearBoomTimeout, clearSpin, clearTimer]);

  return {
    screen,
    players,
    activePlayer,
    activePlayerIndex,
    category,
    dice,
    hasRolled,
    isRolling,
    phase,
    targetCount,
    minPlayers: MIN_PLAYERS,
    maxPlayers: MAX_PLAYERS,
    startGame,
    changeCategory,
    roll,
    startBomb,
    nextPlayer,
    goToTally,
    assignLoss,
    backToSetup,
  };
}
