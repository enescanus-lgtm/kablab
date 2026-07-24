"use client";

import { useEffect, useRef, useState } from "react";
import type { AppScreen, RoundPhase } from "./types";

const THEME_SRC = "/audio/theme.mp3";
const FUSE_SRC = "/audio/fuse.mp3";

function playExplosion() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const noiseDuration = 0.55;
    const bufferSize = Math.floor(ctx.sampleRate * noiseDuration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const t = i / bufferSize;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.2);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.setValueAtTime(1800, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(120, now + 0.4);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.9, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + noiseDuration);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + noiseDuration);

    const boom = ctx.createOscillator();
    boom.type = "sine";
    boom.frequency.setValueAtTime(120, now);
    boom.frequency.exponentialRampToValueAtTime(35, now + 0.45);
    const boomGain = ctx.createGain();
    boomGain.gain.setValueAtTime(0.7, now);
    boomGain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
    boom.connect(boomGain);
    boomGain.connect(ctx.destination);
    boom.start(now);
    boom.stop(now + 0.5);

    window.setTimeout(() => {
      void ctx.close();
    }, 800);
  } catch {
    // Audio may be blocked; ignore
  }
}

type UseGameAudioArgs = {
  screen: AppScreen;
  phase: RoundPhase;
  muted: boolean;
};

export function useGameAudio({ screen, phase, muted }: UseGameAudioArgs) {
  const themeRef = useRef<HTMLAudioElement | null>(null);
  const fuseRef = useRef<HTMLAudioElement | null>(null);
  const lastBoomRef = useRef(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const theme = new Audio(THEME_SRC);
    theme.loop = true;
    theme.preload = "auto";
    theme.volume = 0.45;

    const fuse = new Audio(FUSE_SRC);
    fuse.loop = true;
    fuse.preload = "auto";
    fuse.volume = 0.55;

    themeRef.current = theme;
    fuseRef.current = fuse;

    const unlock = () => setUnlocked(true);
    window.addEventListener("pointerdown", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      theme.pause();
      fuse.pause();
      themeRef.current = null;
      fuseRef.current = null;
    };
  }, []);

  useEffect(() => {
    const theme = themeRef.current;
    const fuse = fuseRef.current;
    if (!theme || !fuse || !unlocked) return;

    if (muted) {
      theme.pause();
      fuse.pause();
      return;
    }

    const fuseActive = screen === "playing" && phase === "running";
    const themeActive =
      screen === "tutorial" ||
      screen === "setup" ||
      (screen === "playing" && phase !== "running");

    if (fuseActive) {
      theme.pause();
      void fuse.play().catch(() => undefined);
    } else {
      fuse.pause();
      fuse.currentTime = 0;
      if (themeActive) {
        void theme.play().catch(() => undefined);
      } else {
        theme.pause();
      }
    }
  }, [screen, phase, muted, unlocked]);

  useEffect(() => {
    if (screen === "boom") {
      if (!lastBoomRef.current && !muted) {
        playExplosion();
      }
      lastBoomRef.current = true;
      themeRef.current?.pause();
      fuseRef.current?.pause();
      if (fuseRef.current) fuseRef.current.currentTime = 0;
    } else {
      lastBoomRef.current = false;
    }
  }, [screen, muted]);
}
