"use client";

import { useLayoutEffect } from "react";

// Re-applies the locale the blocking head script chose, in case hydration
// resets attributes on <html>. Detection rules match that script.
export function KeepLocale() {
  useLayoutEffect(() => {
    const list = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
    const pt = /^pt([-_]|$)/i.test(String(list[0] || "en"));
    document.documentElement.lang = pt ? "pt-BR" : "en";
    document.documentElement.dataset.locale = pt ? "pt" : "en";
  }, []);
  return null;
}
