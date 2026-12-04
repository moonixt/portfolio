"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import { siSubstack } from "simple-icons";
import { Wrap } from "@/app/components/ui";
import { getArticles, type Article } from "@/lib/articles";
import type { Locale } from "@/lib/locale";
import { intlLocale } from "@/lib/locale";
import { messages } from "@/lib/messages";

export function ArticlesSection({ locale }: { locale: Locale }) {
  const t = messages[locale].articles;
  const articles = getArticles(locale);
  const fmt = new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "short", year: "numeric" });
  const root = useRef<HTMLUListElement>(null);
  // cada artigo sobe e aparece quando entra na tela
  useEffect(() => {
    const items = [...(root.current?.children ?? [])] as HTMLElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((i) => (i.dataset.in = ""));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).dataset.in = "";
          io.unobserve(e.target);
        }),
      { threshold: 0.2 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section id="artigos" className="scroll-mt-20 pt-24 pb-6">
      <Wrap>
        <div className="relative border-t border-white/8 pt-4">
          <span className="absolute -top-px left-0 h-px w-3 bg-ink" aria-hidden />
          <p className="text-[12px] text-muted">{t.label}</p>
        </div>
        <div className="mt-8 mb-10 grid gap-6 lg:grid-cols-[1fr_460px] lg:gap-14">
          <h2 className="display text-[2.4rem] sm:text-[3.4rem]">{t.headline}</h2>
          <p className="text-[18px] leading-[1.6] text-ink/70 lg:pt-2">{t.sub}</p>
        </div>
        <ul ref={root} className="space-y-4">
          {articles.map((a, i) => (
            <li
              key={a.href}
              style={{ transitionDelay: `${i * 90}ms` }}
              className="translate-y-8 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] data-[in]:translate-y-0 data-[in]:opacity-100"
            >
              <Row a={a} locale={locale} fmt={fmt} />
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

function Row({ a, locale, fmt }: { a: Article; locale: Locale; fmt: Intl.DateTimeFormat }) {
  const t = messages[locale].articles;
  return (
    <a
      href={a.href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ "--c": a.accent } as React.CSSProperties}
      className="group relative grid gap-5 overflow-hidden rounded-[28px] bg-surface p-4 transition-colors hover:bg-[#1c1b19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 md:grid-cols-[260px_1fr] md:gap-8 md:p-5"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-90"
        style={{ background: `radial-gradient(50% 80% at 100% 100%, color-mix(in srgb, ${a.accent} 20%, transparent), transparent 70%)` }}
      />
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-auto md:min-h-[190px]">
        {a.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.cover.src} alt="" loading="lazy" draggable={false} className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${a.cover.light ? "bg-white object-cover object-left-top" : "object-cover"}`} />
        ) : (
          <div className="flex h-full w-full items-end p-4" style={{ background: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1px, transparent 0) 0 0 / 14px 14px, linear-gradient(135deg, color-mix(in srgb, ${a.accent} 55%, #111), #111 85%)` }}>
            <svg viewBox="0 0 24 24" aria-hidden className="h-14 w-14 opacity-90" fill="#fff">
              <path d={siSubstack.path} />
            </svg>
          </div>
        )}
      </div>
      <div className="relative flex min-w-0 flex-col py-1 md:pr-3">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
          <span className="flex items-center gap-1.5 font-semibold tracking-[0.06em] text-ink/85">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: a.accent }} />
            {a.source.toUpperCase()}
          </span>
          <span>{fmt.format(new Date(a.date + "T00:00:00"))}</span>
          <span>{t.read(a.read)}</span>
          <span className="rounded-full border border-white/15 px-2 py-px text-[10px] font-semibold tracking-[0.08em]">{a.lang}</span>
        </p>
        <h3 className="mt-3 text-[24px] leading-[1.15] font-medium tracking-[-0.025em] md:text-[30px]">{a.title}</h3>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.6] text-ink/70">{a.excerpt}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {a.topics.map((t) => (
            <li key={t} className="rounded-full border border-white/12 px-2.5 py-0.5 text-[12px] text-ink/85">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-auto flex items-center gap-2 pt-5 text-[13px] font-medium text-ink/90">
          {t.cta} <span aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
        </p>
      </div>
    </a>
  );
}
