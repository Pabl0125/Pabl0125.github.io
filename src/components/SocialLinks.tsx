"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { GitHubIcon } from "@/components/socials/GitHubIcon";
import { LinkedInIcon } from "@/components/socials/LinkedInIcon";
import { MailIcon } from "@/components/socials/MailIcon";
import { XIcon } from "@/components/socials/XIcon";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/i18n/messages";

export function SocialLinks() {
  const { t } = useLanguage();

  return (
    <nav
      aria-label="Social links"
      className="flex flex-wrap items-center gap-2.5 text-[var(--fg)]"
    >
      <a
        href={SOCIAL_LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.profile.socials.github}
        title={t.profile.socials.github}
        className="inline-flex items-center justify-center rounded-md p-1.5 opacity-85 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
      >
        <GitHubIcon />
      </a>
      <a
        href={SOCIAL_LINKS.x}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.profile.socials.x}
        title={t.profile.socials.x}
        className="inline-flex items-center justify-center rounded-md p-1.5 opacity-85 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
      >
        <XIcon />
      </a>
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.profile.socials.linkedin}
        title={t.profile.socials.linkedin}
        className="inline-flex items-center justify-center rounded-md p-1.5 opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
      >
        <LinkedInIcon />
      </a>
      <a
        href={SOCIAL_LINKS.email}
        aria-label={`${t.profile.socials.email}: ${CONTACT_EMAIL}`}
        className="group inline-flex items-center rounded-full px-1.5 py-1.5 opacity-85 transition-all duration-300 ease-out hover:bg-[var(--hover)] hover:px-2.5 hover:opacity-100 focus-visible:bg-[var(--hover)] focus-visible:px-2.5 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)] motion-reduce:transition-none"
      >
        <MailIcon />
        <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] motion-reduce:transition-none">
          <span className="overflow-hidden whitespace-nowrap pl-0 font-mono text-xs text-[var(--muted)] opacity-0 transition-all duration-300 ease-out group-hover:pl-2 group-hover:text-[var(--fg)] group-hover:opacity-100 group-focus-visible:pl-2 group-focus-visible:text-[var(--fg)] group-focus-visible:opacity-100 motion-reduce:transition-none">
            {CONTACT_EMAIL}
          </span>
        </span>
      </a>
    </nav>
  );
}
