import { useEffect } from "react";
import { useNavigationType } from "react-router-dom";

// Arrivée par un lien : repart du haut de la page et place le focus sur focusRef
// (facultatif). Avec les boutons du navigateur ou un rechargement (POP), le
// navigateur restaure lui-même la position.
const useScrollTopOnLink = (focusRef) => {
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return;
    window.scrollTo({ top: 0, behavior: "instant" });
    focusRef?.current?.focus({ preventScroll: true });
  }, [navigationType, focusRef]);
};

export default useScrollTopOnLink;
