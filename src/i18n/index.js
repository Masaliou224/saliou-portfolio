import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import fr from "../locales/fr/translation.json";
import en from "../locales/en/translation.json";

// garde <html lang="…"> synchronisé avec la langue affichée
i18n.on("languageChanged", () => {
  document.documentElement.lang = i18n.resolvedLanguage || "fr";
});

i18n
  // détecte la langue du navigateur/OS du visiteur
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
    },
    fallbackLng: "fr",
    supportedLngs: ["fr", "en"],
    nonExplicitSupportedLngs: true, // "en-US", "fr-CA", etc. retombent sur "en"/"fr"

    detection: {
      // ordre : choix déjà fait manuellement (LanguageSwitcher) > langue du navigateur/OS > <html lang="">
      order: ["localStorage", "navigator", "htmlTag"],
      lookupLocalStorage: "portfolio_lang",
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false, // React échappe déjà le HTML par défaut
    },

    react: {
      useSuspense: false, // évite d'avoir à ajouter un <Suspense> pour ce projet
    },
  });

export default i18n;
