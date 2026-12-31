import { useTranslation } from "react-i18next";

// Renvoie une fonction qui lit un champ { fr, en } dans la langue affichée.
const useLocalized = () => {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "fr";

  return (field) => field?.[lang];
};

export default useLocalized;
