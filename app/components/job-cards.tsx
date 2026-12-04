"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type React from "react";
import { HScroll } from "@/app/components/h-scroll";
import { DetailShell } from "@/app/components/work-section";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { resumeFor, type Job } from "@/lib/resume";

const ART = [
  { src: "/media/art/turner.webp", pt: "Chuva, Vapor e Velocidade", en: "Rain, Steam and Speed", artist: "Turner", year: "1844" },
  { src: "/media/art/monet.webp", pt: "A estação Saint-Lazare", en: "La Gare Saint-Lazare", artist: "Monet", year: "1877" },
  { src: "/media/art/bedroom.webp", pt: "O quarto em Arles", en: "Bedroom in Arles", artist: "Van Gogh", year: "1888" },
  { src: "/media/art/wanderer.webp", pt: "O caminhante sobre o mar de névoa", en: "Wanderer above the Sea of Fog", artist: "Friedrich", year: "1818" },
  { src: "/media/art/balance.webp", pt: "Mulher com uma balança", en: "Woman Holding a Balance", artist: "Vermeer", year: "c. 1664" },
  { src: "/media/art/letter.webp", pt: "Moça lendo uma carta à janela", en: "Girl Reading a Letter at an Open Window", artist: "Vermeer", year: "c. 1659" },
  { src: "/media/art/starry.webp", pt: "Noite estrelada sobre o Ródano", en: "Starry Night over the Rhône", artist: "Van Gogh", year: "1888" },
];

function artTitle(i: number, locale: Locale) {
  const a = ART[i];
  return locale === "en" ? a.en : a.pt;
}

const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

type Open = { i: number; el: HTMLElement };

export function JobCards({ top, locale }: { top: React.ReactNode; locale: Locale }) {
  const jobs = resumeFor(locale).jobs;
  const [open, setOpen] = useState<Open | null>(null);
  return (
    <>
      <HScroll rows={1} top={top}>
        {jobs.map((j, i) => (
          <JobCard key={`${j.company}-${j.period}`} j={j} i={i} locale={locale} hidden={open?.i === i} onOpen={(el) => setOpen({ i, el })} />
        ))}
      </HScroll>
      {open && <JobDetail key={open.i} j={jobs[open.i]} i={open.i} locale={locale} cardEl={open.el} onClosed={() => setOpen(null)} />}
    </>
  );
}

function JobCard({ j, i, locale, hidden, onOpen }: { j: Job; i: number; locale: Locale; hidden: boolean; onOpen: (el: HTMLElement) => void }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.opacity = "0";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.animate(
          [
            { opacity: 0, transform: "translateY(48px) scale(0.97)" },
            { opacity: 1, transform: "translateY(0) scale(1)" },
          ],
          { duration: 800, easing: EASE, fill: "backwards" },
        );
        el.style.opacity = "";
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.style.opacity = "";
    };
  }, []);
  return (
    <article
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={messages[locale].job.open(j.role, j.company)}
      onClick={(e) => onOpen(e.currentTarget)}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onOpen(e.currentTarget);
        }
      }}
      style={{ "--c": j.accent, visibility: hidden ? "hidden" : undefined } as React.CSSProperties}
      className="group relative flex min-h-[320px] cursor-pointer flex-col overflow-hidden rounded-[28px] bg-surface transition-colors hover:bg-[#1c1b19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 lg:h-[min(420px,calc(100vh-26.5rem))] lg:min-h-[340px] lg:w-[380px] lg:flex-none"
    >
      <JobFace j={j} i={i} locale={locale} />
    </article>
  );
}

// Cara do card: pintura, período, cargo e empresa. Serve para o card e para o topo do detalhe.
function JobFace({ j, i, locale, detail = false }: { j: Job; i: number; locale: Locale; detail?: boolean }) {
  const a = ART[i];
  const title = artTitle(i, locale);
  const current = messages[locale].job.current;
  return (
    <div className="relative flex h-full flex-col">
      <div className={`relative flex-none overflow-hidden ${detail ? "h-[260px] md:h-[340px]" : "h-[170px]"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.src} alt={`${title}, ${a.artist}`} loading="lazy" draggable={false} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-x-6 top-5 flex items-start justify-between gap-4">
          <span className="flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[10px] leading-4 font-semibold tracking-[0.08em] text-ink backdrop-blur-md">
            <span className="relative h-1.5 w-1.5 flex-none rounded-full" style={{ background: j.accent }}>
              {j.current && <span className="absolute -inset-[3px] animate-ping rounded-full opacity-50" style={{ background: j.accent }} />}
            </span>
            {j.period.toUpperCase()}
          </span>
          {j.current && (
            <span className="rounded-full border bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] backdrop-blur-md" style={{ borderColor: `${j.accent}88`, color: j.accent }}>
              {current}
            </span>
          )}
        </div>
        <span className="absolute right-6 bottom-1.5 text-[9px] text-ink/45">
          {a.artist}, {a.year}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end p-6 md:px-8">
        <h3 className={`leading-tight font-medium tracking-[-0.02em] ${detail ? "text-[28px]" : "text-[22px]"}`}>{j.role}</h3>
        <p className="mt-2 text-[14px] text-ink/80">{j.company}</p>
        {!detail && (
          <span aria-hidden className="mt-4 h-0.5 w-8 rounded-full" style={{ background: j.accent }} />
        )}
      </div>
    </div>
  );
}

function JobDetail({ j, i, locale, cardEl, onClosed }: { j: Job; i: number; locale: Locale; cardEl: HTMLElement; onClosed: () => void }) {
  const a = ART[i];
  const t = messages[locale].job;
  const title = artTitle(i, locale);
  return (
    <DetailShell
      name={`${j.role}, ${j.company}`}
      accent={j.accent}
      back={t.back}
      cardEl={cardEl}
      onClosed={onClosed}
      face={
        <div className="-m-6 md:-m-8">
          <JobFace j={j} i={i} locale={locale} detail />
        </div>
      }
    >
      <div>
        <p className="text-[12px] font-semibold tracking-[0.08em] text-muted">{j.period.toUpperCase()}</p>
        <h2 className="mt-3 text-[34px] leading-[1.05] font-medium tracking-[-0.04em] md:text-[48px]">{j.role}</h2>
        <p className="mt-5 max-w-[52ch] text-[18px] leading-[1.5] text-ink/80">
          {j.company} · {j.place}
          {j.note ? `. ${j.note}.` : ""}
        </p>
        <div className="mt-10 max-w-[62ch]">
          <h3 className="text-[20px] font-medium tracking-[-0.02em]">{t.did}</h3>
          {j.bullets.map((b) => (
            <p key={b} className="mt-3 text-[16px] leading-[1.7] text-ink/75">
              {b}.
            </p>
          ))}
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <p className="text-[12px] text-muted">{t.company}</p>
          <p className="mt-3 text-[14px] text-ink/85">{j.company}</p>
        </div>
        <div>
          <p className="text-[12px] text-muted">{t.location}</p>
          <p className="mt-3 text-[14px] text-ink/85">{j.place}</p>
        </div>
        <div>
          <p className="text-[12px] text-muted">{t.period}</p>
          <p className="mt-3 text-[14px] text-ink/85">{j.period}</p>
        </div>
        <div>
          <p className="text-[12px] text-muted">{t.painting}</p>
          <p className="mt-3 text-[14px] text-ink/70">
            {title}, {a.artist}, {a.year}. {t.publicDomain}
          </p>
        </div>
      </div>
    </DetailShell>
  );
}
