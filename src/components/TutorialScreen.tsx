"use client";

import { useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/shared/i18n";

type TutorialScreenProps = {
  onDone: () => void;
};

export function TutorialScreen({ onDone }: TutorialScreenProps) {
  const { t } = useLanguage();
  const [page, setPage] = useState(0);
  const pages = t.tutorialPages;
  const current = pages[page];
  const isLast = page === pages.length - 1;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-4 py-8 sm:px-6">
      <div className="mb-4 flex justify-end">
        <LanguageToggle />
      </div>
      <header className="mb-6 text-center">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.35em] text-[var(--gold)]">
          {t.partyGame}
        </p>
        <h1 className="font-display text-5xl font-bold text-[var(--cream)] drop-shadow-[3px_4px_0_rgba(0,0,0,0.35)] sm:text-6xl">
          KABLAB
        </h1>
      </header>

      <section className="rounded-[1.5rem] border-[3px] border-[var(--ink)] bg-[var(--cream)] p-5 text-[var(--ink)] shadow-[6px_8px_0_rgba(0,0,0,0.28)] sm:p-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--wood)]">
          {current.eyebrow}
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
          {current.title}
        </h2>
        <p className="mt-3 text-base font-semibold leading-relaxed text-[var(--ink)]/85">
          {current.body}
        </p>
        <p className="mt-4 rounded-xl border-2 border-dashed border-[var(--ink)]/25 bg-white/70 px-3 py-2 text-sm font-bold text-[var(--wood)]">
          {current.example}
        </p>

        <div className="mt-5 flex items-center justify-center gap-2">
          {pages.map((_, index) => (
            <span
              key={index}
              className={[
                "h-2.5 rounded-full transition-all",
                index === page
                  ? "w-7 bg-[var(--coral)]"
                  : "w-2.5 bg-[var(--ink)]/20",
              ].join(" ")}
            />
          ))}
        </div>

        <div className="mt-5 flex gap-2">
          {page > 0 && (
            <button
              type="button"
              onClick={() => setPage((p) => p - 1)}
              className="font-display flex-1 rounded-2xl border-[3px] border-[var(--ink)] bg-white px-4 py-3 text-lg font-bold shadow-[3px_4px_0_rgba(0,0,0,0.2)]"
            >
              {t.back}
            </button>
          )}
          <button
            type="button"
            onClick={() => (isLast ? onDone() : setPage((p) => p + 1))}
            className="font-display flex-[2] rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--coral)] px-4 py-3 text-lg font-bold text-white shadow-[3px_4px_0_rgba(0,0,0,0.25)]"
          >
            {isLast ? t.setupPlayers : t.next}
          </button>
        </div>

        {!isLast && (
          <button
            type="button"
            onClick={onDone}
            className="mt-3 w-full text-center text-sm font-bold text-[var(--ink)]/50 underline-offset-2 hover:underline"
          >
            {t.skip}
          </button>
        )}
      </section>
    </main>
  );
}
