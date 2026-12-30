import React from "react";
import { useTranslation } from "react-i18next";

// année, type de structure et nom propre restent identiques dans les 2 langues
const experiences = [
  { key: "siga", year: "2026", ongoing: true, roleType: "company", company: "SIGA" },
  { key: "peautau", year: "2026", roleType: "company", company: "Peautau Béton Sénégal" },
  { key: "itcs", year: "2025 — 2026", roleType: "company", company: "ITCS Group" },
  { key: "simplon", year: "2025", roleType: "company", company: "Simplon Guinée" },
  { key: "ansuten", year: "2025", roleType: "org", company: "ANSUTEN" },
];

const Experience = () => {
  const { t } = useTranslation();

  return (
    <section id="experience" className="py-16 px-6 md:px-12 lg:px-[72px] border-b border-line-soft scroll-mt-[52px]">
      <span className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3.5 block">
        {t("experience.eyebrow")}
      </span>
      <h2 className="font-display text-2xl md:text-3xl font-semibold mb-3.5">
        {t("experience.title")}
      </h2>
      <p className="text-mist-dim max-w-2xl text-[15px] mb-9">
        {t("experience.intro")}
      </p>

      <div className="flex flex-col">
        {experiences.map((exp, i) => (
          <div
            key={exp.key}
            className={`grid grid-cols-1 sm:grid-cols-[90px_1fr] gap-5 py-6 ${
              i !== 0 ? "border-t border-line-soft" : ""
            }`}
          >
            <div className="font-mono text-[13px] text-accent pt-0.5">
              {exp.year}
              {exp.ongoing && ` — ${t("experience.present")}`}
            </div>
            <div>
              <h3 className="font-display text-[17px] font-semibold mb-1">
                {t(`experience.items.${exp.key}_title`)}
              </h3>
              <div className="font-mono text-xs text-mist-faint mb-2.5">
                {t(`experience.role_prefix.${exp.roleType}`)} · {exp.company}
              </div>
              <p className="text-sm text-mist-dim max-w-xl">
                {t(`experience.items.${exp.key}_text`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
