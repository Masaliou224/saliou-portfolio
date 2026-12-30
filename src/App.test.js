import { fireEvent, render, screen } from "@testing-library/react";
import i18n from "./i18n";
import App from "./App";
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
