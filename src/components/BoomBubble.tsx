"use client";

import { useLanguage } from "@/shared/i18n";

type BoomBubbleProps = {
  loserName?: string | null;
  onContinue: () => void;
};

const SHARDS = Array.from({ length: 12 }, (_, i) => i * 30);

export function BoomBubble({ loserName, onContinue }: BoomBubbleProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onContinue}
      className="fixed inset-0 z-50 flex min-h-dvh w-full cursor-pointer items-center justify-center bg-[radial-gradient(circle_at_center,#ff6b4a_0%,#c81e1e_45%,#1a1208_100%)] px-4"
      aria-label={t.boomAria}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {SHARDS.map((deg, i) => (
          <span
            key={deg}
            className="animate-burst-shard absolute left-1/2 top-1/2 h-3 w-14 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[var(--gold)]"
            style={
              {
                "--rot": `${deg}deg`,
                animationDelay: `${i * 0.03}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="animate-boom-pop relative">
        <div className="comic-burst relative flex min-h-[180px] min-w-[240px] items-center justify-center px-5 py-7 sm:min-h-[240px] sm:min-w-[320px] sm:px-8 sm:py-10">
          <span className="font-display absolute left-[8%] top-[10%] rotate-[-12deg] text-xl font-bold text-[var(--gold)] sm:text-3xl">
            ★
          </span>
          <span className="font-display absolute right-[10%] top-[12%] rotate-[18deg] text-lg font-bold text-[var(--coral)] sm:text-2xl">
            ★
          </span>
          <div className="text-center">
            <p className="font-display text-[clamp(3rem,15vw,6.5rem)] font-bold leading-none tracking-tight text-[var(--ink)] drop-shadow-[3px_4px_0_var(--gold)]">
              KABLAB!
            </p>
            {loserName ? (
              <p className="mt-3 font-display text-xl font-bold text-[var(--coral)] sm:text-2xl">
                {t.loser(loserName)}
              </p>
            ) : (
              <p className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--coral)] sm:mt-3 sm:text-sm">
                {t.boomSub}
              </p>
            )}
          </div>
        </div>
        <p className="mt-6 text-center text-sm font-bold text-white/85">
          {t.boomContinue}
        </p>
      </div>
    </button>
  );
}
