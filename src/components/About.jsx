import React from "react";
import { motion } from "framer-motion";
import { useTranslation, Trans } from "react-i18next";

const CAPABILITY_KEYS = [
  { icon: "◆", key: "web" },
  { icon: "▣", key: "uxui" },
  { icon: "⚙", key: "automation" },
  { icon: "▲", key: "content" },
  { icon: "◐", key: "learning" },
  { icon: "◈", key: "opportunities" },
];

// Le texte du lien est fourni par la traduction (<Trans>).
const InlineLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-accent underline hover:text-emerald-400"
  >
    {children}
  </a>
);

const About = () => {
  const { t } = useTranslation();

  return (
    <section className="pt-page-top pb-page-bottom px-page-x">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent mb-item block">
          {t("about.eyebrow")}
        </span>
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-item">
          {t("about.title")}
        </h2>
        <p className="text-mist-dim max-w-2xl text-[15px] mb-section">
          <Trans
            i18nKey="about.intro"
            components={{
              1: <InlineLink href="https://www.linkedin.com/in/masaliou224/" />,
              3: <InlineLink href="https://github.com/Masaliou224" />,
            }}
          />
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid">
        {CAPABILITY_KEYS.map((cap, i) => (
          <motion.div
            key={cap.key}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="bg-surface border border-line rounded-card p-card hover:border-accent hover:-translate-y-0.5 transition-all"
          >
            <div className="w-8.5 h-[34px] rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-item">
              {cap.icon}
            </div>
            <h3 className="font-display text-[15px] font-semibold mb-1.5">
              {t(`about.capabilities.${cap.key}_title`)}
            </h3>
            <p className="text-[12.5px] text-mist-dim">
              {t(`about.capabilities.${cap.key}_text`)}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
