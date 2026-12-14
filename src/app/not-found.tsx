"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex w-full max-w-[660px] flex-1 flex-col px-6 pb-20 pt-10 sm:px-8 sm:pt-14">
      <div className="flex items-center justify-end gap-1.5">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <section className="flex flex-1 flex-col items-start justify-center py-20">
        <p className="font-mono text-xs tracking-widest text-[var(--subtle)]">
          404
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.02em] text-[var(--fg)] sm:text-5xl">
          {t.notFound.title}
        </h1>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--muted)]">
          {t.notFound.description}
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          <span>{t.notFound.backHome}</span>
        </Link>
      </section>
    </main>
  );
}
