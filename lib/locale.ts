export type Locale = "pt" | "en";

export function intlLocale(locale: Locale): string {
  return locale === "pt" ? "pt-BR" : "en-US";
}

/** Hides the page during a locale redirect, and picks one 404 translation. */
export const localeCss = `
html[data-redirecting] body { visibility: hidden !important; }
html:not([data-locale="en"]) [data-locale-slot="en"] { display: none !important; }
html[data-locale="en"] [data-locale-slot="pt"] { display: none !important; }
`.trim();

/**
 * Runs while the document is parsing, before body content paints.
 * pt / pt-BR / pt-PT (and pt_BR) stay on Portuguese. Every other primary
 * language goes to English. No localStorage: the browser language is the only signal.
 */
export const localeScript = `
(function () {
  try {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    var primary = String(list[0] || "en");
    var pt = /^pt([-_]|$)/i.test(primary);
    var root = document.documentElement;
    root.lang = pt ? "pt-BR" : "en";
    root.setAttribute("data-locale", pt ? "pt" : "en");
    var path = location.pathname || "/";
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    if (path.slice(-5) === ".html") path = path.slice(0, -5);
    if (path === "/index" || path === "") path = "/";
    var tail = (location.search || "") + (location.hash || "");
    if (!pt && path === "/") {
      root.setAttribute("data-redirecting", "");
      location.replace("/en" + tail);
    } else if (pt && path === "/en") {
      root.setAttribute("data-redirecting", "");
      location.replace("/" + tail);
    }
  } catch (e) {}
})();
`.trim();
