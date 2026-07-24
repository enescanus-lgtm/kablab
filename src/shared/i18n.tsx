"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Locale } from "./categories";

type TutorialPage = {
  eyebrow: string;
  title: string;
  body: string;
  example: string;
};

type Dictionary = {
  partyGame: string;
  tapToPlay: string;
  newGame: string;
  turn: string;
  howMany: string;
  playerN: (n: number) => string;
  start: string;
  setupBlurb: string;
  back: string;
  next: string;
  skip: string;
  setupPlayers: string;
  categoryTap: string;
  categoryGuide: string;
  die1: string;
  die2: string;
  diceRolling: string;
  tapDice: string;
  tapDiceGuide: string;
  zeroReroll: string;
  sayThings: (n: number) => string;
  doneNext: string;
  bombGuide: string;
  bombRunningAria: string;
  bombStartAria: string;
  bombNeedDice: string;
  bombTapLight: string;
  bombFuseHint: string;
  bombRollThen: string;
  bombTapStart: string;
  loser: (name: string) => string;
  boomSub: string;
  boomContinue: string;
  boomAria: string;
  mute: string;
  unmute: string;
  tutorialPages: TutorialPage[];
};

const TR: Dictionary = {
  partyGame: "Parti Oyunu",
  tapToPlay: "Dokunarak oyna",
  newGame: "Yeni oyun",
  turn: "Sıra",
  howMany: "Kaç kişi?",
  playerN: (n) => `Oyuncu ${n}`,
  start: "Başla!",
  setupBlurb: "Oyuncu sayısını seç, isimleri yaz, oyuna başla!",
  back: "Geri",
  next: "İleri",
  skip: "Atla",
  setupPlayers: "Oyuncuları kur",
  categoryTap: "Kategori · dokun = değiştir",
  categoryGuide: "1 · Kategori — dokun veya atla",
  die1: "Zar 1",
  die2: "Zar 2",
  diceRolling: "Zarlar dönüyor…",
  tapDice: "Zarlara dokun",
  tapDiceGuide: "2 · Zarlara dokun",
  zeroReroll: "0 — tekrar dokun",
  sayThings: (n) => `${n} şey söyle!`,
  doneNext: "Bitti! — Sıradaki",
  bombGuide: "3 · Bombaya dokun",
  bombRunningAria: "Bomba yanıyor",
  bombStartAria: "Bombayı başlat",
  bombNeedDice: "Önce zar at",
  bombTapLight: "Dokun — yak",
  bombFuseHint: "Fitil yanıyor… acele et!",
  bombRollThen: "Zarlara dokun, sonra bombayı yak",
  bombTapStart: "Bombaya dokun — başlasın",
  loser: (name) => `${name} kaybetti!`,
  boomSub: "Boom · Patladı",
  boomContinue: "Çizik eklendi · dokunarak devam",
  boomAria: "Kablab! Devam etmek için dokun",
  mute: "Sessiz",
  unmute: "Ses aç",
  tutorialPages: [
    {
      eyebrow: "Nasıl oynanır?",
      title: "Kategori + zar",
      body: "Rastgele bir kategori gelir. Zarlara dokun — iki zarın toplamı, o kategoriden kaç şey söylemen gerektiğini gösterir.",
      example: "Örnek: 1 + 2 ve Meyveler → elma, muz, şeftali",
    },
    {
      eyebrow: "Sonra ne?",
      title: "Bombayı yak",
      body: "Sıra sende: isimleri söyle, sonra “Bitti! — Sıradaki” ile geç. Fitil 30–60 sn arası rastgele yanar — kimde patlarsa o kaybeder.",
      example: "Süre görünmez. Acele et, ama panik yapma!",
    },
    {
      eyebrow: "Dokunarak oyna",
      title: "Sıra böyle",
      body: "1) İstersen kategoriyi değiştir  2) Zar at  3) Bombayı yak  4) Tur sırasında sırayı geç. Altın ışıltı bir sonraki dokunuşu gösterir.",
      example: "Hazırsan oyuncu kurulumuna geçelim.",
    },
  ],
};

const EN: Dictionary = {
  partyGame: "Party Game",
  tapToPlay: "Tap to play",
  newGame: "New game",
  turn: "Turn",
  howMany: "How many?",
  playerN: (n) => `Player ${n}`,
  start: "Start!",
  setupBlurb: "Pick player count, enter names, and start!",
  back: "Back",
  next: "Next",
  skip: "Skip",
  setupPlayers: "Set up players",
  categoryTap: "Category · tap to change",
  categoryGuide: "1 · Category — tap or skip",
  die1: "Die 1",
  die2: "Die 2",
  diceRolling: "Rolling…",
  tapDice: "Tap the dice",
  tapDiceGuide: "2 · Tap the dice",
  zeroReroll: "0 — tap again",
  sayThings: (n) => `Name ${n} things!`,
  doneNext: "Done! — Next",
  bombGuide: "3 · Tap the bomb",
  bombRunningAria: "Bomb is burning",
  bombStartAria: "Light the bomb",
  bombNeedDice: "Roll dice first",
  bombTapLight: "Tap — light",
  bombFuseHint: "Fuse is burning… hurry!",
  bombRollThen: "Tap the dice, then light the bomb",
  bombTapStart: "Tap the bomb to start",
  loser: (name) => `${name} loses!`,
  boomSub: "Boom · Exploded",
  boomContinue: "Point added · tap to continue",
  boomAria: "Kablab! Tap to continue",
  mute: "Mute",
  unmute: "Unmute",
  tutorialPages: [
    {
      eyebrow: "How to play",
      title: "Category + dice",
      body: "You get a random category. Tap the dice — the total is how many things you must name from that category.",
      example: "Example: 1 + 2 and Fruits → apple, banana, peach",
    },
    {
      eyebrow: "Then what?",
      title: "Light the bomb",
      body: "On your turn: say the names, then hit “Done! — Next”. The fuse burns a random 30–60 seconds — whoever holds it when it blows loses.",
      example: "Time stays hidden. Hurry, but don’t panic!",
    },
    {
      eyebrow: "Tap to play",
      title: "The order",
      body: "1) Optionally change category  2) Roll dice  3) Light the bomb  4) Pass turns while it burns. The gold glow shows the next tap.",
      example: "Ready? Let’s set up the players.",
    },
  ],
};

const DICTS: Record<Locale, Dictionary> = { tr: TR, en: EN };

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("tr");

  useEffect(() => {
    const saved = window.localStorage.getItem("kablab-locale");
    if (saved === "tr" || saved === "en") {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("kablab-locale", next);
    document.documentElement.lang = next;
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, t: DICTS[locale] }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
