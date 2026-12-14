"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageToggle } from "@/components/LanguageToggle";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GITHUB_AVATAR_URL } from "@/i18n/messages";

function CornerArrow() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[var(--subtle)]"
      aria-hidden="true"
    >
      <path d="M4 3v5.5A1.5 1.5 0 0 0 5.5 10H12" />
      <path d="M9.5 7.5 12 10l-2.5 2.5" />
    </svg>
  );
}

export function Portfolio() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex w-full max-w-[660px] flex-1 flex-col px-6 pb-20 pt-10 sm:px-8 sm:pt-14">
      {/* Top utility bar — no upper logo, only language & theme controls */}
      <div className="flex items-center justify-end gap-1.5">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      {/* Header / Profile */}
      <header className="mt-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="flex items-center gap-4">
          <Image
            src={GITHUB_AVATAR_URL}
            alt={t.profile.name}
            width={60}
            height={60}
            priority
            className="h-[60px] w-[60px] shrink-0 rounded-full object-cover ring-1 ring-[var(--border)]"
          />
          <div>
            <h1 className="font-serif text-[2.25rem] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--fg)] sm:text-[2.55rem]">
              {t.profile.name}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--muted)]">
              <span>{t.profile.handle}</span>
              <span className="mx-1.5 text-[var(--subtle)]">&middot;</span>
              <span>{t.profile.subtitle}</span>
            </p>
          </div>
        </div>

        <SocialLinks />
      </header>

      {/* Optional Bio — intentionally empty by default; edit `profile.bio` in src/i18n/en.json & es.json */}
      {t.profile.bio.trim().length > 0 && (
        <p className="mt-7 text-[15px] leading-relaxed text-[var(--muted)]">
          {t.profile.bio}
        </p>
      )}

      <hr className="my-10 border-0 border-t border-[var(--border)]" />

      {/* Education & Involvement */}
      <section aria-labelledby="section-experience">
        <h2
          id="section-experience"
          className="text-sm font-normal text-[var(--muted)]"
        >
          {t.sections.experience}
        </h2>

        <div className="mt-6 space-y-7">
          {t.experience.map((org) => (
            <div key={org.id}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-white p-0.5 ring-1 ring-black/10 dark:ring-white/10">
                    <Image
                      src={org.logo}
                      alt={org.logoAlt}
                      width={24}
                      height={24}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  {org.url ? (
                    <a
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-[15px] font-medium text-[var(--fg)] transition-opacity hover:opacity-75"
                    >
                      {org.name}
                    </a>
                  ) : (
                    <span className="truncate text-[15px] font-medium text-[var(--fg)]">
                      {org.name}
                    </span>
                  )}
                </div>
                <span className="shrink-0 text-sm text-[var(--muted)] tabular-nums">
                  {org.summaryPeriod}
                </span>
              </div>

              <ul className="mt-2.5 space-y-2 pl-2">
                {org.roles.map((role) => (
                  <li
                    key={`${org.id}-${role.title}`}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <div className="flex items-center gap-2.5 text-[14px] text-[var(--fg)]/90">
                      <CornerArrow />
                      <span>{role.title}</span>
                    </div>
                    <span className="shrink-0 pl-[23px] text-sm text-[var(--muted)] tabular-nums sm:pl-0">
                      {role.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <hr className="my-10 border-0 border-t border-[var(--border)]" />

      {/* Projects */}
      <section aria-labelledby="section-projects">
        <h2
          id="section-projects"
          className="text-sm font-normal text-[var(--muted)]"
        >
          {t.sections.projects}
        </h2>

        <ul className="mt-6 space-y-3.5">
          {t.projects.map((project) => (
            <li key={project.id}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-2 flex flex-col justify-between gap-1 rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--hover)] sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-white p-0.5 ring-1 ring-black/10 dark:ring-white/10">
                    <Image
                      src={project.logo}
                      alt={project.logoAlt}
                      width={24}
                      height={24}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <p className="truncate text-[15px]">
                    <span className="font-medium text-[var(--fg)]">
                      {project.name}
                    </span>
                    <span className="mx-2 text-[var(--subtle)]">~</span>
                    <span className="text-[var(--muted)]">
                      {project.description}
                    </span>
                  </p>
                </div>
                <span className="shrink-0 pl-9 text-sm text-[var(--muted)] tabular-nums sm:pl-0">
                  {project.date}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <hr className="my-10 border-0 border-t border-[var(--border)]" />

      {/* Certifications */}
      <section aria-labelledby="section-certifications">
        <h2
          id="section-certifications"
          className="text-sm font-normal text-[var(--muted)]"
        >
          {t.sections.certifications}
        </h2>

        <ul className="mt-6 space-y-4">
          {t.certifications.map((cert) => {
            const content = (
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start sm:gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-white p-0.5 ring-1 ring-black/10 dark:ring-white/10">
                    <Image
                      src={cert.logo}
                      alt={cert.logoAlt}
                      width={24}
                      height={24}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-[var(--fg)]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--muted)]">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 pl-9 text-sm text-[var(--muted)] tabular-nums sm:pl-0">
                  {cert.date}
                </span>
              </div>
            );

            return (
              <li key={cert.id}>
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-mx-2 block rounded-lg px-2 py-1.5 transition-colors hover:bg-[var(--hover)]"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="py-0.5">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
