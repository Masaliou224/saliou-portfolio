import React from "react";
import { useTranslation } from "react-i18next";

const LANGS = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation();
  const current = (i18n.resolvedLanguage || i18n.language || "fr").slice(0, 2);

  return (
    <div
      role="group"
      aria-label={t("a11y.language")}
      className="flex items-center gap-1 bg-surface2 border border-line rounded-full p-1"
    >
      {LANGS.map((lang) => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          aria-pressed={current === lang.code}
          className={`touch-target font-mono text-[10px] px-2.5 py-1 rounded-full transition-colors ${
            current === lang.code
              ? "bg-accent text-ink"
              : "text-mist-faint hover:text-mist"
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
