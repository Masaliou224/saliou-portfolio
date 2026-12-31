import React from "react";
import { useTranslation } from "react-i18next";
import { experiences } from "../data/experiences";
import useLocalized from "../data/useLocalized";

const Experience = () => {
  const { t } = useTranslation();
  const localized = useLocalized();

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
            key={exp.slug}
            className={`grid grid-cols-1 sm:grid-cols-[90px_1fr] gap-5 py-6 ${
              i !== 0 ? "border-t border-line-soft" : ""
            }`}
          >
            <div className="font-mono text-[13px] text-accent pt-0.5">
              {localized(exp.period)}
            </div>
            <div>
              <h3 className="font-display text-[17px] font-semibold mb-1">
                {localized(exp.title)}
              </h3>
              <div className="font-mono text-xs text-mist-faint mb-2.5">
                {t(`experience.role_prefix.${exp.structureType}`)} · {exp.company}
              </div>
              <p className="text-sm text-mist-dim max-w-xl">
                {localized(exp.summary)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
