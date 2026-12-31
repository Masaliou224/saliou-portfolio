import React, { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigationType, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { experiences, experiencePath } from "../data/experiences";
import useLocalized from "../data/useLocalized";

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";

// Aperçu généré à la volée via Microlink, comme sur la page Projets.
const screenshotUrl = (url) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

const Block = ({ title, children }) => (
  <section className="border-t border-line-soft py-7">
    <h3 className="font-display text-[17px] font-semibold mb-3">{title}</h3>
    {children}
  </section>
);

const Paragraph = ({ children }) => (
  <p className="text-sm text-mist-dim max-w-2xl whitespace-pre-line">{children}</p>
);

const List = ({ items }) => (
  <ul className="flex flex-col gap-2.5 max-w-2xl">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-sm text-mist-dim">
        <span aria-hidden="true" className="text-accent">▸</span>
        <span className="min-w-0">{item}</span>
      </li>
    ))}
  </ul>
);

const WebsitePreview = ({ url }) => {
  const { t } = useTranslation();
  const [failed, setFailed] = useState(false);
  const site = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`block max-w-md bg-surface border border-line rounded-card overflow-hidden hover:border-accent transition-colors ${FOCUS_RING}`}
    >
      {!failed && (
        <img
          src={screenshotUrl(url)}
          alt={t("experience.detail.preview_alt", { site })}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-[200px] w-full object-cover object-top bg-surface2 border-b border-line"
        />
      )}
      <span className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="font-mono text-xs text-mist-faint truncate">{site}</span>
        <span className="flex items-center gap-1.5 text-xs text-accent flex-shrink-0">
          {t("experience.detail.visit")} <ExternalLink size={12} aria-hidden="true" />
        </span>
      </span>
    </a>
  );
};

const NeighborLink = ({ experience, direction }) => {
  const { t } = useTranslation();
  const localized = useLocalized();
  const isNext = direction === "next";
  const Icon = isNext ? ArrowRight : ArrowLeft;

  return (
    <Link
      to={experiencePath(experience)}
      className={`flex items-center gap-3 bg-surface border border-line rounded-card p-4 hover:border-accent transition-colors ${FOCUS_RING} ${
        isNext ? "flex-row-reverse text-right sm:col-start-2" : ""
      }`}
    >
      <Icon size={18} aria-hidden="true" className="text-accent flex-shrink-0" />
      <span className="flex-1 min-w-0">
        <span className="block font-mono text-[11px] text-mist-faint mb-1">
          {t(`experience.detail.${direction}`)}
        </span>
        <span className="block font-display text-sm font-semibold">{experience.company}</span>
        <span className="block text-xs text-mist-dim">{localized(experience.title)}</span>
      </span>
    </Link>
  );
};

const Detail = ({ index }) => {
  const { t } = useTranslation();
  const localized = useLocalized();
  const navigationType = useNavigationType();
  const headingRef = useRef(null);

  const exp = experiences[index];
  const previous = experiences[index - 1];
  const next = experiences[index + 1];
  const label = (key) => t(`experience.detail.${key}`);

  const title = localized(exp.title);

  // Arrivée par un lien : on repart du haut de la page. Avec Précédent/Suivant
  // ou un rechargement (POP), le navigateur gère lui-même la position.
  useEffect(() => {
    if (navigationType === "POP") return;
    window.scrollTo({ top: 0, behavior: "instant" });
    headingRef.current.focus({ preventScroll: true });
  }, [navigationType]);

  useEffect(() => {
    const siteTitle = document.title;
    document.title = `${title} · ${exp.company} — Mamadou Saliou Diallo`;
    return () => {
      document.title = siteTitle;
    };
  }, [title, exp.company]);

  const facts = [
    ["structure", exp.company],
    ["period", localized(exp.period)],
    ["location", localized(exp.location)],
    ["contract", localized(exp.contract)],
  ].filter(([, value]) => value);

  const context = localized(exp.context);
  const missions = localized(exp.missions) || [];
  const challenge = localized(exp.challenge);
  const solution = localized(exp.solution);
  const program = localized(exp.program) || [];
  const results = localized(exp.results) || [];
  const learnings = localized(exp.learnings) || [];

  return (
    <article className="py-16 px-6 md:px-12 lg:px-[72px]">
      <Link
        to="/experience"
        className={`inline-flex items-center gap-2 py-2 mb-6 rounded font-mono text-xs text-mist-dim hover:text-accent transition-colors ${FOCUS_RING}`}
      >
        <ArrowLeft size={14} aria-hidden="true" /> {label("back")}
      </Link>

      <header className="pb-8">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl md:text-3xl font-semibold mb-6 focus:outline-none"
        >
          {title}
        </h2>
        <dl className="grid grid-cols-2 xl:grid-cols-4 gap-x-5 gap-y-4 bg-surface border border-line rounded-card p-5">
          {facts.map(([key, value]) => (
            <div key={key}>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-mist-faint mb-1">
                {label(key)}
              </dt>
              <dd className="text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {context && (
        <Block title={label("context")}>
          <Paragraph>{context}</Paragraph>
        </Block>
      )}

      {missions.length > 0 && (
        <Block title={label("missions")}>
          <List items={missions} />
        </Block>
      )}

      {(challenge || solution) && (
        <Block title={label("challenge_solution")}>
          <div className="flex flex-col gap-4">
            {[["challenge", challenge], ["solution", solution]]
              .filter(([, value]) => value)
              .map(([key, value]) => (
                <div key={key}>
                  <h4 className="font-mono text-xs text-accent mb-1.5">{label(key)}</h4>
                  <Paragraph>{value}</Paragraph>
                </div>
              ))}
          </div>
        </Block>
      )}

      {program.length > 0 && (
        <Block title={label("program")}>
          <List items={program} />
        </Block>
      )}

      {results.length > 0 && (
        <Block title={label("results")}>
          <List items={results} />
        </Block>
      )}

      {exp.technologies.length > 0 && (
        <Block title={label("technologies")}>
          <ul className="flex flex-wrap gap-2">
            {exp.technologies.map((tech) => (
              <li
                key={tech}
                className="font-mono text-xs px-3 py-1.5 rounded-full border border-accent2/30 text-accent2 bg-surface2"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Block>
      )}

      {(exp.website || exp.screenshots.length > 0) && (
        <Block title={label("preview")}>
          <div className="flex flex-col gap-4">
            {exp.website && <WebsitePreview url={exp.website} />}
            {exp.screenshots.map((shot) => (
              <img
                key={shot.src}
                src={shot.src}
                alt={localized(shot.alt)}
                loading="lazy"
                className="max-w-full w-auto self-start border border-line rounded-card"
              />
            ))}
          </div>
        </Block>
      )}

      {learnings.length > 0 && (
        <Block title={label("learnings")}>
          <List items={learnings} />
        </Block>
      )}

      <nav
        aria-label={label("nav_label")}
        className="border-t border-line-soft pt-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {previous && <NeighborLink experience={previous} direction="previous" />}
        {next && <NeighborLink experience={next} direction="next" />}
      </nav>
    </article>
  );
};

const ExperienceDetail = () => {
  const { slug } = useParams();
  const index = experiences.findIndex((exp) => exp.slug === slug);

  if (index === -1) return <Navigate to="/experience" replace />;

  // key : repart d'un état neuf quand on passe d'une expérience à l'autre
  return <Detail key={slug} index={index} />;
};

export default ExperienceDetail;
