import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { experiences, experiencePath } from "../data/experiences";
import useLocalized from "../hooks/useLocalized";
import useScrollTopOnLink from "../hooks/useScrollTopOnLink";

const Experience = () => {
  const { t } = useTranslation();
  const localized = useLocalized();
  useScrollTopOnLink();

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

      <ul className="flex flex-col gap-3.5">
        {experiences.map((exp) => (
          <li key={exp.slug}>
            <Link
              to={experiencePath(exp)}
              className="group grid grid-cols-1 sm:grid-cols-[90px_1fr] gap-x-5 gap-y-2 bg-surface border border-line rounded-card p-5 hover:border-accent hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
                <p className="text-sm text-mist-dim max-w-xl">{localized(exp.summary)}</p>
                <span className="inline-flex items-center gap-1.5 mt-3.5 text-sm font-semibold text-accent">
                  {t("experience.detail.view_details")}
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Experience;
