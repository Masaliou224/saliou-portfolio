import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    key: "olosuite",
    title: "Olo suite",
    href: "https://olosuite.com/",
    type: "live",
  },
  {
    key: "marketplace",
    title: "MarketPlace",
    href: "https://github.com/Masaliou224/loumo-place",
    type: "code",
  },
  {
    key: "nmafokhai",
    title: "N'mafôkhai",
    href: "https://github.com/Masaliou224/N-maf-khai",
    type: "code",
  },
  {
    key: "audio",
    title: "Audio Player",
    href: "https://github.com/Masaliou224/Audio-Player",
    type: "code",
  },
];

// Aperçu généré à la volée via Microlink (pas de backend/clé nécessaire).
const screenshotUrl = (url) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

const ProjectThumb = ({ project }) => {
  const { t } = useTranslation();
  const [failed, setFailed] = useState(false);

  if (project.type === "live" && !failed) {
    return (
      <div className="relative">
        {/* fausse barre de navigateur, pour bien lire "site en ligne" */}
        <div className="flex items-center gap-1.5 bg-surface2 border-b border-line px-3 py-2">
          <span className="w-2 h-2 rounded-full bg-mist-faint/40" />
          <span className="w-2 h-2 rounded-full bg-mist-faint/40" />
          <span className="w-2 h-2 rounded-full bg-mist-faint/40" />
          <span className="ml-2 font-mono text-[10px] text-mist-faint truncate">
            {project.href.replace(/^https?:\/\//, "")}
          </span>
        </div>
        <img
          src={screenshotUrl(project.href)}
          alt={t("projects.preview_alt", { title: project.title })}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-[140px] w-full object-cover object-top bg-surface2"
        />
      </div>
    );
  }

  return (
    <div className="h-[140px] flex flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,theme(colors.surface2)_0_10px,theme(colors.surface)_10px_20px)] text-mist-faint">
      <Github size={22} />
      <span className="font-mono text-[11px]">{t("projects.code_source_label")}</span>
    </div>
  );
};

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section className="pt-page-top pb-page-bottom px-page-x">
      <span className="font-mono text-[11px] uppercase tracking-wider text-accent mb-item block">
        {t("projects.eyebrow")}
      </span>
      <h2 className="font-display text-2xl md:text-3xl font-semibold mb-item">
        {t("projects.title")}
      </h2>
      <p className="text-mist-dim max-w-2xl text-[15px] mb-section">
        {t("projects.intro")}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid">
        {projects.map((project) => (
          <a
            key={project.key}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-surface border border-line rounded-card overflow-hidden hover:-translate-y-1 hover:border-accent transition-all"
          >
            <ProjectThumb project={project} />
            <div className="p-card">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="font-display text-[14.5px] font-semibold">
                  {project.title}
                </h3>
                <span
                  className={`flex items-center gap-1 font-mono text-[9.5px] px-1.5 py-0.5 rounded flex-shrink-0 ${
                    project.type === "live"
                      ? "text-accent border border-accent/30 bg-accent/10"
                      : "text-mist-faint border border-line"
                  }`}
                >
                  {project.type === "live" ? (
                    <>
                      <ExternalLink size={10} /> {t("projects.badge_live")}
                    </>
                  ) : (
                    <>
                      <Github size={10} /> {t("projects.badge_code")}
                    </>
                  )}
                </span>
              </div>
              <p className="text-xs text-mist-dim">
                {t(`projects.items.${project.key}_desc`)}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
