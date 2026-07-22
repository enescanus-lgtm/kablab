"use client";

type DieProps = {
  value: number;
  rolling?: boolean;
  label: string;
};

const PIP_LAYOUT: Record<number, number[]> = {
  0: [],
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
};

export function Die({ value, rolling, label }: DieProps) {
  const pips = PIP_LAYOUT[value] ?? [];

  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      <div
        aria-label={`${label}: ${value}`}
        className={[
          "relative grid h-[4.5rem] w-[4.5rem] grid-cols-3 grid-rows-3 place-items-center rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--dice-face)] p-1.5 shadow-[4px_6px_0_rgba(0,0,0,0.35)] sm:h-28 sm:w-28 sm:p-2",
          rolling ? "animate-dice-spin" : "",
        ].join(" ")}
      >
        {Array.from({ length: 9 }, (_, index) => (
          <span
            key={index}
            className={[
              "h-2.5 w-2.5 rounded-full sm:h-3.5 sm:w-3.5",
              pips.includes(index) ? "bg-[var(--ink)]" : "bg-transparent",
            ].join(" ")}
          />
        ))}
        {value === 0 && (
          <span className="font-display absolute inset-0 flex items-center justify-center text-3xl font-bold text-[var(--coral)] sm:text-4xl">
            0
          </span>
        )}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--cream)]/70 sm:text-xs">
        {label}
      </span>
    </div>
  );
}
