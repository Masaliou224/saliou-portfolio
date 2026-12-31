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
    <section id="skills" className="py-16 px-6 md:px-12 lg:px-[72px] border-b border-line-soft scroll-mt-[52px]">
      <span className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3.5 block">
        {t("skills.eyebrow")}
      </span>
      <h2 className="font-display text-2xl md:text-3xl font-semibold mb-3.5">
        {t("skills.title")}
      </h2>
      <p className="text-mist-dim max-w-2xl text-[15px] mb-9">
        {t("skills.intro")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-surface border border-line rounded-card p-5">
          <h4 className="font-mono text-[11px] uppercase tracking-wide text-mist-faint mb-3.5">
            {t("skills.tech_stack_label")}
          </h4>
          <div className="flex flex-wrap gap-2">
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

        <div className="bg-surface border border-line rounded-card p-5">
          <h4 className="font-mono text-[11px] uppercase tracking-wide text-mist-faint mb-3.5">
            {t("skills.soft_skills_label")}
          </h4>
          <div className="flex flex-wrap gap-2">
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

        <div className="bg-surface border border-line rounded-card p-5">
          <h4 className="font-mono text-[11px] uppercase tracking-wide text-mist-faint mb-3.5">
            {t("skills.tools_label")}
          </h4>
          <div className="flex flex-wrap gap-2">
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
