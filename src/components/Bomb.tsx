"use client";

type BombProps = {
  running: boolean;
  disabled?: boolean;
  onStart: () => void;
};

export function Bomb({ running, disabled, onStart }: BombProps) {
  return (
    <button
      type="button"
      onClick={onStart}
      disabled={disabled || running}
      aria-label={running ? "Bomba yanıyor" : "Bombayı başlat"}
      className={[
        "group relative mx-auto flex w-full max-w-[240px] flex-col items-center disabled:cursor-default",
        !running && !disabled ? "cursor-pointer" : "",
      ].join(" ")}
    >
      <div
        className={[
          "relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44",
          running ? "animate-bomb-live" : "animate-bomb-idle",
          !running && !disabled
            ? "transition group-hover:scale-105 group-active:scale-95"
            : "",
        ].join(" ")}
      >
        {/* Short curly fuse — decorative only, never shrinks with time */}
        <svg
          className="absolute left-1/2 top-0 z-20 h-14 w-16 -translate-x-1/2 -translate-y-1 sm:h-16 sm:w-20"
          viewBox="0 0 64 56"
          fill="none"
          aria-hidden
        >
          <path
            d="M32 52 C32 40, 18 36, 22 24 C26 12, 40 18, 38 8"
            stroke="#c4a574"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M32 52 C32 40, 18 36, 22 24 C26 12, 40 18, 38 8"
            stroke="#8b6914"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="3 5"
            fill="none"
            opacity="0.7"
          />
          <g className={running ? "animate-fuse-spark" : "opacity-50"}>
            <circle cx="38" cy="8" r="5" fill="#ff6b3d" />
            <circle cx="38" cy="8" r="2.5" fill="#ffe566" />
            <path
              d="M38 1 L39.5 5 L43 4 L40.5 7 L44 9 L40 9.5 L41 13.5 L38 10.5 L35 13.5 L36 9.5 L32 9 L35.5 7 L33 4 L36.5 5 Z"
              fill="#ffb347"
              className={running ? "animate-fuse-spark" : ""}
            />
          </g>
        </svg>

        {/* Cap */}
        <div className="absolute left-1/2 top-[18%] z-10 h-4 w-6 -translate-x-1/2 rounded-t-md border-2 border-[var(--ink)] bg-[#6b7280] sm:h-5 sm:w-7" />

        {/* Body */}
        <div className="relative mt-6 h-[72%] w-[72%] rounded-[46%] border-[4px] border-[var(--ink)] bg-gradient-to-br from-[#4b5563] via-[#1f2937] to-[#0b0f14] shadow-[5px_7px_0_rgba(0,0,0,0.4)]">
          <div className="absolute left-[16%] top-[18%] h-5 w-10 rotate-[-30deg] rounded-full bg-white/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-2xl font-bold text-[var(--gold)] drop-shadow-[2px_2px_0_#000] sm:text-3xl">
              BOOM
            </span>
          </div>
        </div>
      </div>

      {!running && (
        <span className="mt-1 rounded-full border-2 border-[var(--ink)] bg-[var(--cream)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--ink)] sm:text-xs">
          {disabled ? "Önce zar at" : "Dokun — yak"}
        </span>
      )}

      <p className="mt-3 text-center text-xs font-bold text-[var(--cream)]/75 sm:text-sm">
        {running
          ? "Fitil yanıyor… acele et!"
          : disabled
            ? "Zarlara dokun, sonra bombayı yak"
            : "Bombaya dokun — başlasın"}
      </p>
    </button>
  );
}
