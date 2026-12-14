"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { GitHubIcon } from "@/components/socials/GitHubIcon";
import { LinkedInIcon } from "@/components/socials/LinkedInIcon";
import { MailIcon } from "@/components/socials/MailIcon";
import { XIcon } from "@/components/socials/XIcon";
import { SOCIAL_LINKS } from "@/i18n/messages";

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
        aria-label={t.profile.socials.email}
        title={t.profile.socials.email}
        className="inline-flex items-center justify-center rounded-md p-1.5 opacity-85 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
      >
        <MailIcon />
      </a>
    </nav>
  );
}
