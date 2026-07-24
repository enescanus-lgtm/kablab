"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORIES, type CategoryItem } from "./categories";
import {
  diceTotal,
  pickRandomCategory,
  randomRoundSeconds,
  rollDice,
  type DicePair,
} from "./game";
import type { AppScreen, GuideTarget, Player, RoundPhase } from "./types";

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 8;

function makePlayers(count: number, names: string[]): Player[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `p-${index + 1}`,
    name: names[index]?.trim() || `Player ${index + 1}`,
    losses: 0,
  }));
}

export function useKablabGame() {
  const [screen, setScreen] = useState<AppScreen>("tutorial");
  const [players, setPlayers] = useState<Player[]>([]);
  const [category, setCategory] = useState<CategoryItem>(() =>
    pickRandomCategory(CATEGORIES),
  );
  const [dice, setDice] = useState<DicePair>([0, 0]);
  const [hasRolled, setHasRolled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [phase, setPhase] = useState<RoundPhase>("idle");
  const [isRolling, setIsRolling] = useState(false);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);
  const [lastLoser, setLastLoser] = useState<Player | null>(null);
  const [touchedCategory, setTouchedCategory] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const spinRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const boomTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activePlayerIndexRef = useRef(0);
  const playersRef = useRef<Player[]>([]);

  useEffect(() => {
    activePlayerIndexRef.current = activePlayerIndex;
  }, [activePlayerIndex]);

  useEffect(() => {
    playersRef.current = players;
  }, [players]);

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

  const guideTarget: GuideTarget =
    screen !== "playing"
      ? null
      : phase === "running"
        ? "next"
        : !touchedCategory && !hasRolled
          ? "category"
          : !hasRolled || isRolling || targetCount === 0
            ? "dice"
            : "bomb";

  const resetRoundState = useCallback(() => {
    clearTimer();
    clearSpin();
    setCategory((current) => pickRandomCategory(CATEGORIES, current));
    setDice([0, 0]);
    setHasRolled(false);
    setSecondsLeft(60);
    setPhase("idle");
    setIsRolling(false);
    setActivePlayerIndex(0);
    setTouchedCategory(false);
  }, [clearSpin, clearTimer]);

  const finishTutorial = useCallback(() => {
    setScreen("setup");
  }, []);

  const startGame = useCallback((count: number, names: string[]) => {
    const clamped = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, count));
    setPlayers(makePlayers(clamped, names));
    setCategory(pickRandomCategory(CATEGORIES));
    setDice([0, 0]);
    setHasRolled(false);
    setSecondsLeft(60);
    setPhase("idle");
    setIsRolling(false);
    setActivePlayerIndex(0);
    setLastLoser(null);
    setTouchedCategory(false);
    setScreen("playing");
  }, []);

  const changeCategory = useCallback(() => {
    if (phase === "running" || screen !== "playing") return;
    setTouchedCategory(true);
    setCategory((current) => pickRandomCategory(CATEGORIES, current));
  }, [phase, screen]);

  const roll = useCallback(() => {
    if (isRolling || phase === "running" || screen !== "playing") return;

    clearSpin();
    setTouchedCategory(true);
    setIsRolling(true);
    setPhase("idle");
    setSecondsLeft(60);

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

  const explode = useCallback(() => {
    clearTimer();
    const idx = activePlayerIndexRef.current;
    const loser = playersRef.current[idx] ?? null;

    if (loser) {
      setPlayers((current) =>
        current.map((player, index) =>
          index === idx ? { ...player, losses: player.losses + 1 } : player,
        ),
      );
      setLastLoser({ ...loser, losses: loser.losses + 1 });
    } else {
      setLastLoser(null);
    }

    setPhase("idle");
    setScreen("boom");
  }, [clearTimer]);

  const startBomb = useCallback(() => {
    if (screen !== "playing") return;
    if (!hasRolled || isRolling || phase === "running") return;
    if (targetCount === 0) return;

    clearTimer();
    const duration = randomRoundSeconds();
    setSecondsLeft(duration);
    setPhase("running");
    setActivePlayerIndex(0);
    activePlayerIndexRef.current = 0;

    let remaining = duration;
    intervalRef.current = setInterval(() => {
      remaining -= 1;
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        explode();
      }
    }, 1000);
  }, [clearTimer, explode, hasRolled, isRolling, phase, screen, targetCount]);

  const nextPlayer = useCallback(() => {
    if (phase !== "running" || screen !== "playing" || players.length === 0) {
      return;
    }

    setActivePlayerIndex((current) => {
      const next = (current + 1) % players.length;
      activePlayerIndexRef.current = next;
      return next;
    });

    clearSpin();
    setIsRolling(true);
    let ticks = 0;
    spinRef.current = setInterval(() => {
      setDice(rollDice());
      ticks += 1;
      if (ticks >= 8) {
        clearSpin();
        let finalRoll = rollDice();
        while (diceTotal(finalRoll) === 0) {
          finalRoll = rollDice();
        }
        setDice(finalRoll);
        setHasRolled(true);
        setIsRolling(false);
      }
    }, 50);
  }, [clearSpin, phase, players.length, screen]);

  const continueAfterBoom = useCallback(() => {
    clearBoomTimeout();
    resetRoundState();
    setScreen("playing");
  }, [clearBoomTimeout, resetRoundState]);

  useEffect(() => {
    if (screen !== "boom") return;
    boomTimeoutRef.current = setTimeout(() => {
      continueAfterBoom();
    }, 2800);
    return () => clearBoomTimeout();
  }, [screen, clearBoomTimeout, continueAfterBoom]);

  const backToSetup = useCallback(() => {
    clearTimer();
    clearSpin();
    clearBoomTimeout();
    setPlayers([]);
    setLastLoser(null);
    setScreen("setup");
    setPhase("idle");
    setHasRolled(false);
    setDice([0, 0]);
    setSecondsLeft(60);
    setIsRolling(false);
    setActivePlayerIndex(0);
    setTouchedCategory(false);
  }, [clearBoomTimeout, clearSpin, clearTimer]);

  return {
    screen,
    players,
    activePlayer,
    activePlayerIndex,
    lastLoser,
    category,
    dice,
    hasRolled,
    isRolling,
    phase,
    targetCount,
    guideTarget,
    secondsLeft,
    minPlayers: MIN_PLAYERS,
    maxPlayers: MAX_PLAYERS,
    finishTutorial,
    startGame,
    changeCategory,
    roll,
    startBomb,
    nextPlayer,
    continueAfterBoom,
    backToSetup,
  };
}
