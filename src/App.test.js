import { fireEvent, render, screen } from "@testing-library/react";
import i18n from "./i18n";
import App from "./App";
import { experiences } from "./data/experiences";
import fr from "./locales/fr/translation.json";
import en from "./locales/en/translation.json";

const keysOf = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([key, value]) =>
    typeof value === "object" ? keysOf(value, `${prefix}${key}.`) : `${prefix}${key}`
  );

beforeAll(() => {
  // framer-motion (whileInView) utilise cette API, absente de jsdom
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

beforeEach(async () => {
  window.scrollTo = jest.fn(); // absent de jsdom
  window.history.pushState({}, "", "/skills");
  await i18n.changeLanguage("fr");
});

test("les traductions fr et en ont les mêmes clés", () => {
  expect(keysOf(en).sort()).toEqual(keysOf(fr).sort());
});

test("la racine redirige vers /about", () => {
  window.history.pushState({}, "", "/");
  render(<App />);
  expect(window.location.pathname).toBe("/about");
  expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
});

test("le sélecteur de langue traduit la page", async () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Mes compétences" })).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("button", { name: "EN" })[0]);

  expect(await screen.findByRole("heading", { name: "My Skills" })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("en");
});

test("un simple clic sur la poignée ne change pas la largeur enregistrée", () => {
  localStorage.setItem("sidebarWidth", "420");
  render(<App />);
  const handle = screen.getByRole("separator");
  handle.setPointerCapture = () => {};
  handle.releasePointerCapture = () => {};

  fireEvent.pointerDown(handle);
  fireEvent.pointerUp(handle);

  expect(localStorage.getItem("sidebarWidth")).toBe("420");
});

// Chemins des champs { fr, en } dont une seule langue est remplie
// (ou dont les deux listes n'ont pas la même longueur).
const missingTranslations = (value, path = "") => {
  if (!value || typeof value !== "object") return [];
  if ("fr" in value || "en" in value) {
    return value.fr?.length > 0 === value.en?.length > 0 &&
      (!Array.isArray(value.fr) || value.fr.length === value.en.length)
      ? []
      : [path];
  }
  return Object.entries(value).flatMap(([key, child]) =>
    missingTranslations(child, `${path}/${key}`)
  );
};

test("chaque contenu d'expérience est rempli en fr et en en", () => {
  const bySlug = Object.fromEntries(experiences.map((exp) => [exp.slug, exp]));
  expect(Object.keys(bySlug)).toHaveLength(experiences.length);
  expect(missingTranslations(bySlug)).toEqual([]);
});

test("une expérience ouvre son détail, puis la suivante, puis la liste", () => {
  window.history.pushState({}, "", "/experience");
  render(<App />);

  fireEvent.click(screen.getByRole("link", { name: /ITCS Group/ }));
  expect(window.location.pathname).toBe("/experience/itcs-group");
  expect(screen.getByRole("heading", { name: "Mon rôle" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Résultats" })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: /Expérience suivante/ }));
  expect(window.location.pathname).toBe("/experience/simplon-guinee");

  fireEvent.click(screen.getByRole("link", { name: "Toutes les expériences" }));
  expect(window.location.pathname).toBe("/experience");
});

test.each(["/experience/inconnue", "/experience/siga/autre"])(
  "%s ramène à la liste des expériences",
  (path) => {
    window.history.pushState({}, "", path);
    render(<App />);
    expect(window.location.pathname).toBe("/experience");
  }
);
