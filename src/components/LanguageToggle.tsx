"use client";

import { useLanguage } from "@/shared/i18n";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="inline-flex overflow-hidden rounded-full border-2 border-[var(--ink)] bg-[var(--cream)] shadow-[2px_2px_0_rgba(0,0,0,0.2)]">
      <button
        type="button"
        onClick={() => setLocale("tr")}
        className={[
          "px-2.5 py-1 text-xs font-extrabold",
          locale === "tr"
            ? "bg-[var(--gold)] text-[var(--ink)]"
            : "text-[var(--ink)]/55 hover:bg-black/5",
        ].join(" ")}
      >
        TR
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={[
          "px-2.5 py-1 text-xs font-extrabold",
          locale === "en"
            ? "bg-[var(--gold)] text-[var(--ink)]"
            : "text-[var(--ink)]/55 hover:bg-black/5",
        ].join(" ")}
      >
        EN
      </button>
    </div>
  );
}
