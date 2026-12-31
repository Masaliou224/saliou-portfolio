import React from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

// TODO : remplacer le "#" de Simplon par la vraie URL de vérification.
const CERTS = [
  { key: "cert_fcc_rwd", href: "https://freecodecamp.org/certification/massaliou/responsive-web-design" },
  { key: "cert_fcc_js", href: "https://freecodecamp.org/certification/massaliou/javascript-algorithms-and-data-structures-v8" },
  { key: "cert_simplon", href: "#" },
];
const LANG_LEVELS = [
  { key: "fr", level: 100 },
  { key: "en", level: 55 },
  { key: "ar", level: 25 },
];

const Sidebar = () => {
  const { t } = useTranslation();

  return (
    <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto bg-surface border-r border-line p-sidebar flex-col gap-sidebar-block">
      {/* Identité */}
      <div className="flex items-start gap-3">
        <div className="w-16 h-16 rounded-full flex-shrink-0 flex items-center justify-center font-display font-bold text-ink text-xl bg-gradient-to-br from-accent to-emerald-800">
          <img
            src="/Himself.jpg"
            alt="Saliou Profile"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="font-mono text-xs text-accent tracking-wide">
              {t("sidebar.greeting_tag")}
            </div>
            <ThemeToggle />
          </div>
          <h1 className="font-display text-xl font-semibold leading-tight mt-0.5">
            {t("sidebar.title_line1")}
            <br />
            {t("sidebar.title_line2")}
          </h1>
          <div className="mt-2 flex">
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <p className="text-sm text-mist-dim">{t("sidebar.bio")}</p>

      <div>
        <div className="text-sm font-semibold">{t("sidebar.fullname")}</div>
        <div className="text-xs text-mist-faint mt-0.5">
          {t("sidebar.role_location")}
        </div>
      </div>

      {/* Certifications */}
      <div className="border-t border-line-soft pt-sidebar-block">
        <div className="font-mono text-[10.5px] uppercase tracking-wider text-mist-faint mb-item flex items-center gap-2">
          {t("sidebar.certifications_label")}
          <span className="flex-1 h-px bg-line" />
        </div>
        <div className="flex flex-col gap-list">
          {CERTS.map((cert) => (
            <div key={cert.key} className="flex items-center gap-2.5 text-xs">
              <div className="w-[22px] h-[22px] rounded-md bg-surface2 border border-line flex items-center justify-center text-accent flex-shrink-0">
                ✓
              </div>
              <span className="text-mist-dim">{t(`sidebar.${cert.key}`)}</span>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-mist-faint hover:text-accent whitespace-nowrap"
              >
                {t("sidebar.cert_see")}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Langues */}
      <div className="border-t border-line-soft pt-sidebar-block">
        <div className="font-mono text-[10.5px] uppercase tracking-wider text-mist-faint mb-item flex items-center gap-2">
          {t("sidebar.languages_label")}
          <span className="flex-1 h-px bg-line" />
        </div>
        <div className="flex flex-col gap-list">
          {LANG_LEVELS.map((lang) => (
            <div key={lang.key} className="flex items-center justify-between text-xs">
              <span>{t(`languages.${lang.key}`)}</span>
              <div className="w-20 h-1.5 rounded bg-surface2 border border-line overflow-hidden">
                <span
                  className="block h-full bg-accent"
                  style={{ width: `${lang.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <a
        href="/cv-saliou.pdf"
        download
        className="mt-auto inline-flex items-center justify-center gap-2 bg-accent text-ink font-semibold text-sm rounded-card py-2.5 px-4 hover:bg-emerald-400 transition-colors"
      >
        {t("sidebar.cv_button")}
      </a>
    </aside>
  );
};

export default Sidebar;
