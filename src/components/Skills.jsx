import React from "react";
import { useTranslation } from "react-i18next";

const techSkills = [
  "JavaScript", "Typescript", "PHP", "React.js", "Vite.js", "Angular", "Kotlin", "Next.js", "Node.js", "Laravel", "Tailwindcss", "Github", "Supabase", "Docker","WordPress", "Vercel", "Cloudflare", "MySQL", "PostgreSQL",
];

const softSkillKeys = [
  "teamwork", "communication", "autonomy",
  "problem_solving", "rigor", "adaptability",
];

const toolSkills = [
  "VSCode", "Visual Studio", "Notion", "n8n", "Claude Code", "Postman", "Jira", "Microsoft 360", "Figma", "Canva", "Github Desktop", "Android Studio",
];

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="pt-page-top pb-page-bottom px-page-x border-b border-line-soft scroll-mt-[52px]">
      <span className="font-mono text-[11px] uppercase tracking-wider text-accent mb-item block">
        {t("skills.eyebrow")}
      </span>
      <h2 className="font-display text-2xl md:text-3xl font-semibold mb-item">
        {t("skills.title")}
      </h2>
      <p className="text-mist-dim max-w-2xl text-[15px] mb-section">
        {t("skills.intro")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
        <div className="bg-surface border border-line rounded-card p-card">
          <h4 className="font-mono text-[11px] uppercase tracking-wide text-mist-faint mb-item">
            {t("skills.tech_stack_label")}
          </h4>
          <div className="flex flex-wrap gap-list">
            {techSkills.map((skill) => (
              <span
                key={skill}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-accent2/30 text-accent2 bg-surface2"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-line rounded-card p-card">
          <h4 className="font-mono text-[11px] uppercase tracking-wide text-mist-faint mb-item">
            {t("skills.soft_skills_label")}
          </h4>
          <div className="flex flex-wrap gap-list">
            {softSkillKeys.map((key) => (
              <span
                key={key}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-accent3/30 text-accent3 bg-surface2"
              >
                {t(`skills.soft.${key}`)}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-line rounded-card p-card">
          <h4 className="font-mono text-[11px] uppercase tracking-wide text-mist-faint mb-item">
            {t("skills.tools_label")}
          </h4>
          <div className="flex flex-wrap gap-list">
            {toolSkills.map((skill) => (
              <span
                key={skill}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-accent2/30 text-accent2 bg-surface2"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
