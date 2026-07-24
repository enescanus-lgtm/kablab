"use client";

import { useMemo, useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/shared/i18n";

type SetupScreenProps = {
  minPlayers: number;
  maxPlayers: number;
  onStart: (count: number, names: string[]) => void;
};

export function SetupScreen({ minPlayers, maxPlayers, onStart }: SetupScreenProps) {
  const { t } = useLanguage();
  const [count, setCount] = useState(minPlayers);
  const [names, setNames] = useState<string[]>(() =>
    Array.from({ length: maxPlayers }, () => ""),
  );

  const visibleNames = useMemo(() => names.slice(0, count), [names, count]);
  const canStart = visibleNames.every((name) => name.trim().length > 0);

  function updateName(index: number, value: string) {
    setNames((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
  }

  function handleFocus(index: number) {
    const defaultLabel = t.playerN(index + 1);
    setNames((current) => {
      if (current[index] !== defaultLabel) return current;
      const next = [...current];
      next[index] = "";
      return next;
    });
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-4 py-8 sm:px-6">
      <div className="mb-4 flex justify-end">
        <LanguageToggle />
      </div>
      <header className="mb-6 text-center sm:mb-8">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.35em] text-[var(--gold)] sm:text-sm">
          {t.partyGame}
        </p>
        <h1 className="font-display text-5xl font-bold tracking-tight text-[var(--cream)] drop-shadow-[3px_4px_0_rgba(0,0,0,0.35)] sm:text-7xl">
          KABLAB
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm font-semibold text-[var(--cream)]/85 sm:text-base">
          {t.setupBlurb}
        </p>
      </header>

      <section className="rounded-[1.5rem] border-[3px] border-[var(--ink)] bg-[var(--cream)] p-4 text-[var(--ink)] shadow-[6px_8px_0_rgba(0,0,0,0.28)] sm:p-6">
        <p className="mb-3 text-center text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--wood)]">
          {t.howMany}
        </p>
        <div className="mb-5 flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {Array.from({ length: maxPlayers - minPlayers + 1 }, (_, i) => {
            const value = minPlayers + i;
            const active = value === count;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setCount(value)}
                className={[
                  "font-display h-9 w-9 rounded-lg border-[2.5px] border-[var(--ink)] text-base font-bold shadow-[2px_2px_0_rgba(0,0,0,0.18)] transition active:translate-y-0.5 sm:h-10 sm:w-10 sm:text-lg",
                  active
                    ? "bg-[var(--gold)] text-[var(--ink)]"
                    : "bg-white text-[var(--ink)] hover:bg-[var(--gold)]/40",
                ].join(" ")}
              >
                {value}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3">
          {visibleNames.map((name, index) => (
            <label key={index} className="block">
              <span className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[var(--wood)]">
                {t.playerN(index + 1)}
              </span>
              <input
                value={name}
                onChange={(event) => updateName(index, event.target.value)}
                onFocus={() => handleFocus(index)}
                maxLength={18}
                className="w-full rounded-xl border-[3px] border-[var(--ink)] bg-white px-3 py-3 text-base font-bold outline-none ring-[var(--sky)] focus:ring-2 sm:text-lg"
                placeholder={t.playerN(index + 1)}
              />
            </label>
          ))}
        </div>

        <button
          type="button"
          disabled={!canStart}
          onClick={() =>
            onStart(
              count,
              names
                .slice(0, count)
                .map((name, index) => name.trim() || t.playerN(index + 1)),
            )
          }
          className="font-display mt-5 w-full rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--coral)] px-4 py-4 text-xl font-bold text-white shadow-[4px_5px_0_rgba(0,0,0,0.3)] transition enabled:hover:-translate-y-0.5 enabled:active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t.start}
        </button>
      </section>
    </main>
  );
}
