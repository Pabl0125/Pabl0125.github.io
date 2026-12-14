import en from "./en.json";
import es from "./es.json";

export type Locale = "en" | "es";

export interface RoleEntry {
  title: string;
  period: string;
}

export interface OrganizationEntry {
  id: string;
  name: string;
  logo: string;
  logoAlt: string;
  url?: string;
  summaryPeriod: string;
  roles: RoleEntry[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  date: string;
  url: string;
  logo: string;
  logoAlt: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  logo: string;
  logoAlt: string;
  url?: string;
}

export interface Messages {
  meta: {
    title: string;
    description: string;
  };
  controls: {
    switchToDark: string;
    switchToLight: string;
    switchLanguage: string;
  };
  profile: {
    name: string;
    handle: string;
    subtitle: string;
    bio: string;
    socials: {
      github: string;
      x: string;
      linkedin: string;
      email: string;
    };
  };
  sections: {
    experience: string;
    projects: string;
    certifications: string;
  };
  experience: OrganizationEntry[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
}

export const CONTACT_EMAIL = "pabloarro2005@gmail.com";

export const SOCIAL_LINKS = {
  github: "https://github.com/Pabl0125",
  x: "https://x.com/_pabloaraujo_",
  linkedin: "https://www.linkedin.com/in/pablo-araujo-252163423/",
  email: `mailto:${CONTACT_EMAIL}`,
} as const;

export const GITHUB_AVATAR_URL = "https://github.com/Pabl0125.png";

export const messages: Record<Locale, Messages> = {
  en,
  es,
};
