import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const STORAGE_KEY = "scrollPositions";

const readPositions = () => {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

// Position de défilement à chaque changement de page :
// - par un lien : tout en haut, sans animation ;
// - avec Précédent/Suivant du navigateur ou un rechargement (POP) : la position
//   qu'avait cette entrée de l'historique.
const useScrollPosition = () => {
  const { key, pathname } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(null);
  const currentEntry = useRef(null);

  if (positions.current === null) positions.current = readPositions();

  // Avant l'affichage, pour que la page n'apparaisse jamais à la mauvaise hauteur.
  useLayoutEffect(() => {
    const entry = `${key}:${pathname}`;
    currentEntry.current = entry;
    const top = navigationType === "POP" ? positions.current[entry] || 0 : 0;
    window.scrollTo({ top, behavior: "instant" });
  }, [key, pathname, navigationType]);

  useEffect(() => {
    window.history.scrollRestoration = "manual";

    const remember = () => {
      positions.current[currentEntry.current] = window.scrollY;
    };
    const persist = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions.current));
      } catch {
        // stockage indisponible : la position ne survivra pas à un rechargement
      }
    };

    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("pagehide", persist);
    return () => {
      window.removeEventListener("scroll", remember);
      window.removeEventListener("pagehide", persist);
    };
  }, []);
};

export default useScrollPosition;
