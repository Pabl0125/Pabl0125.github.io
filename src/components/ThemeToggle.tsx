"use client";

import { useCallback, useEffect } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getStoredScheme(): "light" | "dark" | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function setMetaScheme(value: "light" | "dark" | "light dark") {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]',
  );
  if (meta) {
    meta.content = value;
  }
}

export function ThemeToggle() {
  const { t } = useLanguage();

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const next =
          event.newValue === "light" || event.newValue === "dark"
            ? event.newValue
            : "light dark";
        setMetaScheme(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggle = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const systemScheme = getSystemScheme();
      const storedScheme = getStoredScheme();
      const currentScheme = storedScheme ?? systemScheme;
      const targetScheme: "light" | "dark" =
        currentScheme === "dark" ? "light" : "dark";

      const applyScheme = () => {
        if (targetScheme === systemScheme) {
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {
            // Ignore storage errors
          }
          setMetaScheme("light dark");
        } else {
          try {
            localStorage.setItem(STORAGE_KEY, targetScheme);
          } catch {
            // Ignore storage errors
          }
          setMetaScheme(targetScheme);
        }
      };

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (
        prefersReducedMotion ||
        typeof document.startViewTransition !== "function"
      ) {
        applyScheme();
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const x =
        event.clientX > 0 || event.clientY > 0
          ? event.clientX
          : rect.left + rect.width / 2;
      const y =
        event.clientX > 0 || event.clientY > 0
          ? event.clientY
          : rect.top + rect.height / 2;

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = document.startViewTransition(() => {
        applyScheme();
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // Fallback if view transition is interrupted
        });
    },
    [],
  );

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]"
    >
      <span className="theme-icon-sun items-center justify-center">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
        <span className="sr-only">{t.controls.switchToLight}</span>
      </span>
      <span className="theme-icon-moon items-center justify-center">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
        <span className="sr-only">{t.controls.switchToDark}</span>
      </span>
    </button>
  );
}
