"use client";

import { useLanguage } from "@/shared/i18n";

type BombProps = {
  running: boolean;
  disabled?: boolean;
  onStart: () => void;
};

export function Bomb({ running, disabled, onStart }: BombProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onStart}
      disabled={disabled || running}
      aria-label={running ? t.bombRunningAria : t.bombStartAria}
      className={[
        "group relative mx-auto flex w-full max-w-[280px] flex-col items-center disabled:cursor-default",
        !running && !disabled ? "cursor-pointer" : "",
      ].join(" ")}
    >
      <div
        className={[
          "relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52",
          running ? "animate-bomb-live" : "animate-bomb-idle",
          !running && !disabled
            ? "transition group-hover:scale-105 group-active:scale-95"
            : "",
        ].join(" ")}
      >
        <svg
          viewBox="0 0 200 220"
          className="h-full w-full drop-shadow-[4px_6px_0_rgba(0,0,0,0.35)]"
          aria-hidden
        >
          <path
            d="M100 78 C98 58, 78 52, 82 34 C86 18, 108 24, 112 12"
            fill="none"
            stroke="#c4a06a"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M100 78 C98 58, 78 52, 82 34 C86 18, 108 24, 112 12"
            fill="none"
            stroke="#8b6914"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="5 7"
            opacity="0.85"
          />

          <rect
            x="90"
            y="72"
            width="20"
            height="16"
            rx="3"
            fill="#1a1208"
            stroke="#0a0a0a"
            strokeWidth="2"
          />

          <circle
            cx="100"
            cy="140"
            r="58"
            fill="#1a1a1a"
            stroke="#0a0a0a"
            strokeWidth="5"
          />
          <ellipse
            cx="78"
            cy="118"
            rx="18"
            ry="12"
            fill="white"
            opacity="0.9"
            transform="rotate(-28 78 118)"
          />
          <ellipse
            cx="92"
            cy="108"
            rx="7"
            ry="5"
            fill="white"
            opacity="0.55"
            transform="rotate(-28 92 108)"
          />

          <g
            className={running ? "animate-fuse-spark" : "opacity-70"}
            style={{ transformOrigin: "112px 12px" }}
          >
            <path
              d="M112 0 L116 8 L126 6 L120 14 L130 20 L118 20 L116 30 L112 22 L108 30 L106 20 L94 20 L104 14 L98 6 L108 8 Z"
              fill="#ff2d2d"
            />
            <path
              d="M112 4 L114.5 10 L122 9 L117.5 14 L124 18 L116.5 18 L115 25 L112 20 L109 25 L107.5 18 L100 18 L106.5 14 L102 9 L109.5 10 Z"
              fill="#ffe566"
            />
            {running && (
              <>
                <circle
                  className="animate-spark-particle"
                  cx="126"
                  cy="4"
                  r="2.5"
                  fill="#ffb347"
                />
                <circle
                  className="animate-spark-particle-delay"
                  cx="100"
                  cy="2"
                  r="2"
                  fill="#ff6b3d"
                />
                <circle
                  className="animate-spark-particle"
                  cx="118"
                  cy="-4"
                  r="1.8"
                  fill="#ffe566"
                />
              </>
            )}
          </g>
        </svg>
      </div>

      {!running && (
        <span className="mt-1 rounded-full border-2 border-[var(--ink)] bg-[var(--cream)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--ink)] sm:text-xs">
          {disabled ? t.bombNeedDice : t.bombTapLight}
        </span>
      )}

      <p className="mt-3 text-center text-xs font-bold text-[var(--cream)]/75 sm:text-sm">
        {running
          ? t.bombFuseHint
          : disabled
            ? t.bombRollThen
            : t.bombTapStart}
      </p>
    </button>
  );
}
