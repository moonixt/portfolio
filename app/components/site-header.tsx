"use client";

import { useState } from "react";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { profile } from "@/lib/work";

const hrefs = ["#projetos", "#curriculo", "#artigos", "#contato"] as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const links = [
    { href: hrefs[0], label: t.nav.projects },
    { href: hrefs[1], label: t.nav.resume },
    { href: hrefs[2], label: t.nav.articles },
    { href: hrefs[3], label: t.nav.contact },
  ];
  const [open, setOpen] = useState(false);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${open ? "bg-bg" : "glass-header"}`}>
      <div className="relative flex h-14 w-full items-center px-5">
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <a href={profile.linkedin} className="hidden text-[13px] text-muted hover:text-ink sm:inline">
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-8 items-center rounded-full border border-white/15 px-3.5 text-[13px] font-medium hover:border-white/35"
          >
            {t.header.cta}
          </a>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 md:hidden"
            aria-expanded={open}
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-3.5 flex-col gap-1">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-white/8 bg-bg px-5 py-3 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="block py-3 text-base" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
