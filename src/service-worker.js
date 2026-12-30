/* eslint-disable no-restricted-globals */
import { clientsClaim } from "workbox-core";
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  precacheAndRoute,
} from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";

self.skipWaiting();
clientsClaim();

// La liste des fichiers du build est injectée ici par react-scripts.
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

// Toutes les pages (/about, /projects…) sont servies par index.html, même hors-ligne.
// Les URL de fichiers (/cv-saliou.pdf…) passent directement par le réseau.
registerRoute(
  new NavigationRoute(createHandlerBoundToURL(`${process.env.PUBLIC_URL}/index.html`), {
    denylist: [/\/[^/?]+\.[^/]+$/],
  })
);

// Supprime le cache manuel des versions précédentes du site.
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.delete("saliou-portfolio-v1"));
});
