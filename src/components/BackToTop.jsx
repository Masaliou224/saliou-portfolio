import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER = 200; // px

// Mobile uniquement. À placer juste avant le footer : « sticky » le garde
// au-dessus de la barre de navigation, puis il s'arrête au-dessus du footer
// au lieu de le recouvrir.
const BackToTop = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const backToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <div className="lg:hidden sticky bottom-[var(--bottom-nav-h)] z-20 h-0">
      <button
        type="button"
        onClick={backToTop}
        aria-label={t("a11y.back_to_top")}
        className={`absolute right-4 bottom-3 w-12 h-12 rounded-full flex items-center justify-center bg-surface2 border border-line text-accent shadow-lg hover:border-accent transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          visible ? "opacity-100" : "opacity-0 invisible"
        }`}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </div>
  );
};

export default BackToTop;
