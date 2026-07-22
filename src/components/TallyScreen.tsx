"use client";

import type { Player } from "@/shared/types";

type TallyScreenProps = {
  players: Player[];
  onAssignLoss: (playerId: string) => void;
  onBackToSetup: () => void;
};

export function TallyScreen({
  players,
  onAssignLoss,
  onBackToSetup,
}: TallyScreenProps) {
  const ranked = [...players].sort((a, b) => b.losses - a.losses);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-4 py-8 sm:px-6">
      <header className="mb-6 text-center">
        <h1 className="font-display text-4xl font-bold text-[var(--cream)] drop-shadow-[3px_4px_0_rgba(0,0,0,0.35)] sm:text-5xl">
          Kim kaybetti?
        </h1>
        <p className="mt-2 text-sm font-semibold text-[var(--cream)]/80 sm:text-base">
          Kaybedene bir çizik ekle, sonraki tura geç
        </p>
      </header>

      <section className="mb-4 flex flex-col gap-3">
        {ranked.map((player) => (
          <button
            key={player.id}
            type="button"
            onClick={() => onAssignLoss(player.id)}
            className="flex items-center justify-between gap-3 rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--cream)] px-4 py-4 text-left text-[var(--ink)] shadow-[4px_5px_0_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <span className="font-display text-xl font-bold sm:text-2xl">
              {player.name}
            </span>
            <span className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold text-[var(--coral)] tabular-nums sm:text-3xl">
                {player.losses}
              </span>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--wood)]">
                çizik
              </span>
            </span>
          </button>
        ))}
      </section>

      <button
        type="button"
        onClick={onBackToSetup}
        className="mx-auto mt-2 text-sm font-bold text-[var(--cream)]/70 underline-offset-2 hover:underline"
      >
        Yeni oyun kur
      </button>
    </main>
  );
}
