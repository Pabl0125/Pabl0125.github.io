"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function LanguageToggle() {
  const { locale, t, toggleLocale } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.controls.switchLanguage}
      title={t.controls.switchLanguage}
      className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md px-2 font-mono text-xs tracking-wide text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
    >
      {locale === "en" ? "ES" : "EN"}
    </button>
  );
}
