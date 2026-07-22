"use client";

import { Bomb } from "@/components/Bomb";
import { BoomBubble } from "@/components/BoomBubble";
import { Die } from "@/components/Die";
import { SetupScreen } from "@/components/SetupScreen";
import { TallyScreen } from "@/components/TallyScreen";
import { useKablabGame } from "@/shared/useKablabGame";

export function GameBoard() {
  const game = useKablabGame();

  if (game.screen === "setup") {
    return (
      <SetupScreen
        minPlayers={game.minPlayers}
        maxPlayers={game.maxPlayers}
        onStart={game.startGame}
      />
    );
  }

  if (game.screen === "tally") {
    return (
      <TallyScreen
        players={game.players}
        onAssignLoss={game.assignLoss}
        onBackToSetup={game.backToSetup}
      />
    );
  }

  const canLightBomb =
    game.hasRolled && !game.isRolling && (game.targetCount ?? 0) > 0;
  const isRunning = game.phase === "running";

  return (
    <>
      {game.screen === "boom" && <BoomBubble onContinue={game.goToTally} />}

      <main className="relative mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-3 py-5 sm:px-6 sm:py-8">
        <header className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-center sm:text-left">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--cream)] drop-shadow-[2px_3px_0_rgba(0,0,0,0.35)] sm:text-5xl">
              KABLAB
            </h1>
            <p className="mt-1 text-xs font-semibold text-[var(--cream)]/75 sm:text-sm">
              Dokunarak oyna
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-1.5 sm:max-w-[60%] sm:justify-end">
            {game.players.map((player, index) => {
              const isActive = isRunning && index === game.activePlayerIndex;
              return (
                <span
                  key={player.id}
                  className={[
                    "rounded-full border-2 border-[var(--ink)] px-2 py-0.5 text-[10px] font-extrabold sm:px-2.5 sm:text-xs",
                    isActive
                      ? "animate-pulse-glow bg-[var(--gold)] text-[var(--ink)]"
                      : "bg-[var(--cream)] text-[var(--ink)]",
                  ].join(" ")}
                >
                  {player.name}{" "}
                  <span className="text-[var(--coral)]">{player.losses}</span>
                </span>
              );
            })}
          </div>
        </header>

        {isRunning && game.activePlayer && (
          <p className="mb-3 text-center font-display text-lg font-bold text-[var(--gold)] sm:mb-4 sm:text-2xl">
            Sıra: {game.activePlayer.name}
          </p>
        )}

        <button
          type="button"
          onClick={game.changeCategory}
          disabled={isRunning}
          aria-label="Kategoriyi değiştir"
          className="animate-bounce-in relative mb-4 overflow-hidden rounded-[1.5rem] border-[3px] border-[var(--ink)] bg-[var(--cream)] px-4 py-5 text-center text-[var(--ink)] shadow-[6px_8px_0_rgba(0,0,0,0.28)] transition enabled:active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-80 sm:mb-6 sm:rounded-[1.75rem] sm:px-5 sm:py-7"
          key={game.category}
        >
          <div className="pointer-events-none absolute -left-6 -top-6 h-16 w-16 rounded-full bg-[var(--gold)]/30 sm:h-20 sm:w-20" />
          <div className="pointer-events-none absolute -bottom-8 -right-4 h-20 w-20 rounded-full bg-[var(--sky)]/25 sm:h-24 sm:w-24" />
          <p className="relative text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--wood)] sm:text-xs">
            Kategori · dokun = değiştir
          </p>
          <h2 className="font-display relative mt-1 text-2xl font-bold leading-tight sm:mt-2 sm:text-4xl">
            {game.category}
          </h2>
        </button>

        <div className="mb-4 flex w-full flex-col items-center gap-3 rounded-[1.5rem] border-[3px] border-dashed border-[var(--cream)]/35 bg-black/15 px-3 py-4 sm:mb-6 sm:gap-4 sm:py-5">
          <button
            type="button"
            onClick={game.roll}
            disabled={game.isRolling || isRunning}
            aria-label="Zar at"
            className="flex w-full flex-col items-center gap-3 transition enabled:hover:opacity-90 enabled:active:scale-[0.99] disabled:cursor-not-allowed"
          >
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
              <Die value={game.dice[0]} rolling={game.isRolling} label="Zar 1" />
              <div className="font-display text-3xl font-bold text-[var(--gold)] drop-shadow-[2px_2px_0_rgba(0,0,0,0.3)] sm:text-4xl">
                +
              </div>
              <Die value={game.dice[1]} rolling={game.isRolling} label="Zar 2" />
            </div>
            <div
              className={[
                "rounded-full border-[3px] border-[var(--ink)] px-4 py-1.5 text-center text-sm font-extrabold shadow-[3px_4px_0_rgba(0,0,0,0.25)] sm:px-5 sm:text-base",
                game.hasRolled && !game.isRolling
                  ? "animate-pulse-glow bg-[var(--gold)] text-[var(--ink)]"
                  : "bg-[var(--felt-deep)]/70 text-[var(--cream)]",
              ].join(" ")}
            >
              {game.isRolling
                ? "Zarlar dönüyor…"
                : game.targetCount === null
                  ? "Zarlara dokun"
                  : game.targetCount === 0
                    ? "0 — tekrar dokun"
                    : `${game.targetCount} şey söyle!`}
            </div>
          </button>

          {isRunning && (
            <button
              type="button"
              onClick={game.nextPlayer}
              disabled={game.isRolling}
              className="font-display w-full max-w-sm rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--coral)] px-4 py-3.5 text-lg font-bold text-white shadow-[4px_5px_0_rgba(0,0,0,0.3)] transition enabled:hover:-translate-y-0.5 enabled:active:translate-y-0.5 disabled:opacity-60 sm:text-xl"
            >
              Bitti! — Sıradaki
            </button>
          )}
        </div>

        <section className="mt-auto flex flex-1 flex-col items-center justify-center pb-4 pt-2">
          <Bomb
            running={isRunning}
            disabled={!canLightBomb}
            onStart={game.startBomb}
          />
        </section>
      </main>
    </>
  );
}
