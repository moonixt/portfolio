"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HerminaWorkspace } from "./hermina-workspace";
import type React from "react";
import Image from "next/image";
import { LoopVideo } from "@/app/components/loop-video";
import * as D from "@/app/components/project-demos";
import { HScroll } from "@/app/components/h-scroll";
import { Wrap } from "@/app/components/ui";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { getProjects } from "@/lib/project-en";
import { type Media, type Project, type ProjectId } from "@/lib/projects";

const demos: Partial<Record<ProjectId, (props: { locale: Locale }) => React.JSX.Element>> = {
  hermina: D.HerminaDemo,
  lynxky: D.LynxkyDemo,
  listenlens: D.ListenLensDemo,
  scraper: D.ScraperDemo,
  unreal: D.UnrealDemo,
  skills: D.SkillsDemo,
  bbplay: D.BBplayDemo,
  nova: D.NovaDemo,
  deimos: D.DeimosDemo,
  botlanding: D.BotLandingDemo,
};

type Open = { p: Project; el: HTMLElement };
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
const DUR = 640;

export function WorkSection({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);
  const t = messages[locale].work;
  const [open, setOpen] = useState<Open | null>(null);
  return (
    <section id="projetos" className="scroll-mt-20 pt-14">
      <Wrap>
        <div className="relative border-t border-white/8 pt-4">
          <span className="absolute -top-px left-0 h-px w-3 bg-ink" aria-hidden />
          <p className="text-[12px] text-muted">{t.label}</p>
        </div>
      </Wrap>
      <HScroll>
        {projects.map((p, i) => (
          <Card key={p.id} p={p} index={i} locale={locale} hidden={open?.p.id === p.id} onOpen={(el) => setOpen({ p, el })} />
        ))}
      </HScroll>
      {open && <Detail key={open.p.id} p={open.p} locale={locale} cardEl={open.el} onClosed={() => setOpen(null)} />}
    </section>
  );
}

function Card({ p, index, locale, hidden, onOpen }: { p: Project; index: number; locale: Locale; hidden: boolean; onOpen: (el: HTMLElement) => void }) {
  const ref = useRef<HTMLElement>(null);
  // Entrada ao rolar: o card começa invisível e sobe com fade quando entra na tela
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.opacity = "0";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // cards da mesma linha entram em sequência
        const col = window.innerWidth >= 1024 ? 0 : window.innerWidth >= 768 ? index % 2 : 0;
        el.animate(
          [
            { opacity: 0, transform: "translateY(48px) scale(0.97)" },
            { opacity: 1, transform: "translateY(0) scale(1)" },
          ],
          { duration: 800, delay: col * 110, easing: EASE, fill: "backwards" },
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
  }, [index]);
  return (
    <article
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={messages[locale].work.open(p.name)}
      onClick={(e) => onOpen(e.currentTarget)}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onOpen(e.currentTarget);
        }
      }}
      style={{ "--c": p.accent, visibility: hidden ? "hidden" : undefined } as React.CSSProperties}
      className={`group relative flex min-h-[400px] cursor-pointer flex-col overflow-hidden rounded-[28px] bg-surface p-6 transition-colors hover:bg-[#1c1b19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 lg:h-[min(450px,calc((100vh-6.5rem)/2))] lg:min-h-0 lg:flex-none ${
        p.wide ? "md:col-span-2 lg:w-[720px]" : "lg:w-[360px]"
      }`}
    >
      <CardFace p={p} wide={!!p.wide} locale={locale} />
    </article>
  );
}

function CardFace({ p, wide, locale, detail = false }: { p: Project; wide: boolean; locale: Locale; detail?: boolean }) {
  const Demo = demos[p.id];
  // na faixa, o card largo com mídia vira duas colunas: texto à esquerda, mídia inteira à direita
  const split = !detail && wide && !!p.media;
  return (
    <>
      {/* brilho da cor do projeto no fundo do card */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-60 transition-opacity group-hover:opacity-90"
        style={{ background: `radial-gradient(70% 60% at 70% 100%, color-mix(in srgb, ${p.accent} 22%, transparent), transparent 70%)` }}
      />
      <div className={`relative flex min-h-0 flex-1 flex-col ${split ? "lg:grid lg:grid-cols-[200px_1fr] lg:grid-rows-[auto_1fr_auto] lg:gap-x-6" : ""}`}>
      <div className="relative flex items-start justify-between gap-4">
        <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em]">{p.name}</h3>
        <span className="flex max-w-[58%] items-start gap-1.5 pt-1.5 text-right text-[10px] leading-4 font-semibold tracking-[0.08em] text-muted">
          <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full" style={{ background: p.accent }} />
          {p.kicker}
        </span>
      </div>
      <p className="relative mt-3 max-w-[34ch] text-[14px] leading-[1.45] text-ink/75">{p.summary}</p>
      <div
        className={`relative mt-auto ${detail ? "pt-8" : "pt-8 lg:pt-3"} ${wide && !p.media ? "md:ml-auto md:w-[78%]" : ""} ${
          split ? "lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center lg:pt-0" : ""
        }`}
      >
        {p.media ? <MediaView m={p.media} name={p.name} wide={wide} detail={detail} locale={locale} /> : Demo ? <Demo locale={locale} /> : null}
      </div>
      {/* link direto no card */}
      {p.href ? (
        <p className="relative mt-4 flex items-center justify-between gap-3 text-[12px] text-muted transition-colors group-hover:text-ink">
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 truncate hover:underline"
          >
            {p.href.replace(/^https?:\/\//, "")}
          </a>
          <span aria-hidden className="flex-none transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </p>
      ) : p.note ? (
        <p className="relative mt-4 text-[12px] text-muted">{p.note}</p>
      ) : null}
      </div>
    </>
  );
}

// Página de detalhe: o card cresce até o topo da tela (movimento compartilhado) e o texto aparece embaixo
function Detail({ p, locale, cardEl, onClosed }: { p: Project; locale: Locale; cardEl: HTMLElement; onClosed: () => void }) {
  return (
    <DetailShell name={p.name} accent={p.accent} back={messages[locale].work.back} cardEl={cardEl} onClosed={onClosed} face={<CardFace p={p} wide locale={locale} detail />}>
      <ProjectBody p={p} locale={locale} />
    </DetailShell>
  );
}

export function DetailShell({
  name,
  accent,
  back,
  cardEl,
  onClosed,
  face: faceNode,
  children,
}: {
  name: string;
  accent: string;
  back: string;
  cardEl: HTMLElement;
  onClosed: () => void;
  face: React.ReactNode;
  children: React.ReactNode;
}) {
  const overlay = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLElement | null>(null);
  const closing = useRef(false);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // posição do card em relação ao palco, como deslocamento e tamanho
  const fromCard = () => {
    const c = cardEl.getBoundingClientRect();
    const s = stage.current!.getBoundingClientRect();
    return { x: c.left - s.left, y: c.top - s.top, w: c.width, h: c.height };
  };

  // Caixa (panel) muda de tamanho; o conteúdo final (face) só escala por igual e a cópia do card (ghost) some
  // por cima. Assim o texto não reflui durante o movimento.
  const frames = (from: { x: number; y: number; w: number; h: number }, to: { w: number; h: number }, reverse: boolean) => {
    const a = { transform: `translate(${from.x}px, ${from.y}px)`, width: `${from.w}px`, height: `${from.h}px` };
    const z = { transform: "translate(0, 0)", width: `${to.w}px`, height: `${to.h}px` };
    return reverse ? [z, a] : [a, z];
  };
  const scaleFrames = (k: number, reverse: boolean) => {
    const a = { transform: `scale(${k})`, opacity: 0 };
    const z = { transform: "scale(1)", opacity: 1 };
    return reverse ? [z, a] : [a, z];
  };

  useLayoutEffect(() => {
    const st = stage.current!;
    const pn = panel.current!;
    const fc = face.current!;
    // o React pode rodar este efeito duas vezes (modo dev): limpa qualquer animação anterior antes de medir
    overlay.current!.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    ghost.current?.remove();
    ghost.current = null;
    fc.style.width = "";
    st.style.height = "";
    const r = pn.getBoundingClientRect();
    st.style.height = `${r.height}px`; // o texto abaixo não se mexe durante a animação
    if (reduced()) return;
    const f = fromCard();
    // cópia visual do card, no tamanho que ele tinha
    const g = cardEl.cloneNode(true) as HTMLElement;
    g.removeAttribute("role");
    g.removeAttribute("tabindex");
    g.removeAttribute("aria-label");
    g.setAttribute("aria-hidden", "true");
    g.style.cssText = `position:absolute;left:0;top:0;width:${f.w}px;height:${f.h}px;margin:0;visibility:visible;pointer-events:none;border-radius:0;transform-origin:0 0`;
    pn.appendChild(g);
    ghost.current = g;
    fc.style.width = `${r.width}px`;
    const k = f.w / r.width;
    const dur = { duration: DUR, easing: EASE };
    const anims = [
      pn.animate(frames(f, { w: r.width, h: r.height }, false), { ...dur, fill: "backwards" }),
      fc.animate(scaleFrames(k, false), { ...dur, fill: "backwards" }),
      g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DUR * 0.45, easing: "ease-out", fill: "forwards" }),
    ];
    Promise.all(anims.map((x) => x.finished)).then(() => {
      fc.style.width = "";
      g.remove();
      ghost.current = null;
    }).catch(() => {});
    overlay.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: DUR * 0.6, easing: "ease-out", fill: "backwards" });
    body.current!.animate(
      [
        { opacity: 0, transform: "translateY(24px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: DUR, delay: DUR * 0.45, easing: EASE, fill: "backwards" },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (reduced()) return onClosed();
    const pn = panel.current!;
    const fc = face.current!;
    const r = pn.getBoundingClientRect();
    const f = fromCard();
    ghost.current?.remove();
    const g = cardEl.cloneNode(true) as HTMLElement;
    g.removeAttribute("role");
    g.removeAttribute("tabindex");
    g.removeAttribute("aria-label");
    g.setAttribute("aria-hidden", "true");
    g.style.cssText = `position:absolute;left:0;top:0;width:${f.w}px;height:${f.h}px;margin:0;visibility:visible;pointer-events:none;border-radius:0`;
    pn.appendChild(g);
    fc.style.width = `${r.width}px`;
    const k = f.w / r.width;
    const dur = { duration: DUR * 0.85, easing: EASE, fill: "forwards" as const };
    const pa = pn.animate(frames(f, { w: r.width, h: r.height }, true), dur);
    fc.animate(scaleFrames(k, true), dur);
    g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: DUR * 0.85, delay: DUR * 0.35, easing: "ease-in", fill: "both" });
    body.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DUR * 0.3, easing: "ease-in", fill: "forwards" });
    overlay.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DUR * 0.85, easing: "ease-in", fill: "forwards" });
    pa.finished.then(onClosed).catch(onClosed);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    overlay.current?.focus();
  }, []);

  return (
    <div
      ref={overlay}
      role="dialog"
      aria-modal="true"
      aria-label={name}
      tabIndex={-1}
      className="fixed inset-0 z-50 overflow-y-auto bg-bg/95 backdrop-blur-md outline-none"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="mx-auto w-full max-w-[1100px] px-4 pt-16 pb-24 md:px-6" onClick={(e) => e.target === e.currentTarget && close()}>
        <button
          type="button"
          onClick={close}
          className="mb-4 flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1.5 text-[12px] text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden>←</span> {back}
        </button>
        <div ref={stage} className="relative">
          <div
            ref={panel}
            style={{ "--c": accent } as React.CSSProperties}
            className="group relative w-full overflow-hidden rounded-[28px] bg-surface"
          >
            <div ref={face} className="relative flex flex-col p-6 md:p-8" style={{ transformOrigin: "0 0" }}>
              {faceNode}
            </div>
          </div>
        </div>
        <div ref={body} className="mt-10 grid gap-8 md:grid-cols-[1fr_320px]">
          {children}
        </div>
      </div>
    </div>
  );
}

function ProjectBody({ p, locale }: { p: Project; locale: Locale }) {
  const t = messages[locale].work;
  return (
    <>

          <div>
            <p className="text-[12px] font-semibold tracking-[0.08em] text-muted">{p.kicker}</p>
            <h2 className="mt-3 text-[40px] leading-none font-medium tracking-[-0.04em] md:text-[56px]">{p.name}</h2>
            <p className="mt-5 max-w-[52ch] text-[18px] leading-[1.5] text-ink/80">{p.summary}</p>
            {p.article && (
              <div className="mt-10 max-w-[62ch]">
                {p.article.map((a) => (
                  <section key={a.h} className="mt-8 first:mt-0">
                    <h3 className="text-[20px] font-medium tracking-[-0.02em]">{a.h}</h3>
                    <p className="mt-2 text-[16px] leading-[1.7] text-ink/75">{a.p}</p>
                  </section>
                ))}
              </div>
            )}
          </div>
          <div className="space-y-6">
            {p.tags && (
              <div>
                <p className="text-[12px] text-muted">{t.highlights}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-white/12 px-3 py-1 text-[12px] text-ink/85">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {p.links && (
              <div>
                <p className="text-[12px] text-muted">{t.repos}</p>
                <ul className="mt-3 space-y-2">
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[14px] text-ink/85 hover:underline">
                        {l.label} <span aria-hidden>↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <p className="text-[12px] text-muted">{t.link}</p>
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
                >
                  {t.openProject} <span aria-hidden>↗</span>
                </a>
              ) : (
                <p className="mt-3 text-[14px] text-ink/70">{p.note ?? t.noPublicLink}</p>
              )}
            </div>
          </div>
          {p.images && (
            <div className="md:col-span-2">
              <p className="text-[12px] text-muted">{p.images.title}</p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {p.images.items.map((g) => (
                  <li key={g.src} className="overflow-hidden rounded-2xl border border-white/10 bg-bg">
                    <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width: 1100px) 520px, 100vw" quality={90} className="block w-full" />
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.gallery && (
            <div className="md:col-span-2">
              <p className="text-[12px] text-muted">{t.pitch}</p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {p.gallery.slides.map((g) => (
                  <li key={g.src} className="overflow-hidden rounded-2xl border border-white/10 bg-bg">
                    <Image src={g.src} alt={g.alt} width={1600} height={900} sizes="(min-width: 1100px) 520px, 100vw" quality={90} className="block w-full" />
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-[12px] text-muted">{t.wireframe}</p>
              <ul className="mt-3 flex gap-3 overflow-x-auto pb-3">
                {p.gallery.screens.map((src, i) => (
                  <li key={src} className="w-[170px] flex-none overflow-hidden rounded-2xl border border-white/10 bg-bg">
                    <Image src={src} alt={t.wireframeAlt(i + 1)} width={262} height={564} className="block w-full" />
                  </li>
                ))}
              </ul>
              {p.gallery.prototype && (
                <a
                  href={p.gallery.prototype}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium transition-colors hover:bg-white/8"
                >
                  {t.figma} <span aria-hidden>↗</span>
                </a>
              )}
            </div>
          )}
    </>
  );
}

function MediaView({ m, name, wide, detail, locale }: { m: Media; name: string; wide: boolean; detail: boolean; locale: Locale }) {
  const frame = "overflow-hidden rounded-xl border border-white/10 bg-bg shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]";
  if (m.kind === "covers") {
    return (
      <div className="flex items-end gap-2.5">
        {m.items.map((it) => (
          <div key={it.src} className="min-w-0 flex-1 overflow-hidden rounded-xl border border-white/10 bg-bg shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
            <Image src={it.src} alt={it.alt} width={it.w} height={it.h} sizes="120px" className="block aspect-square w-full object-cover" />
          </div>
        ))}
      </div>
    );
  }
  if (m.kind === "workspace") {
    return <HerminaWorkspace locale={locale} fit={!detail} />;
  }
  if (m.kind === "phones") {
    return (
      <div className="flex items-end justify-center gap-3 sm:justify-end sm:gap-4">
        {m.items.map((it, i) => (
          <div
            key={it.src}
            className={`overflow-hidden rounded-[22px] border-4 border-[#2a2927] bg-bg ${
              (it.main ? "w-[58%] sm:w-[30%] " : "hidden w-[30%] sm:block ") + "max-w-[190px]"
            } ${it.main ? "" : "sm:mb-8"}`}
            data-phone={i}
          >
            <LoopVideo src={it.src} poster={it.poster} w={360} h={782} className="block aspect-[360/782] w-full object-cover" />
          </div>
        ))}
      </div>
    );
  }
  if (m.kind === "video") {
    return (
      <div className={frame}>
        <LoopVideo
          src={m.src}
          poster={m.poster}
          w={m.w}
          h={m.h}
          className="block h-auto w-full"
        />
      </div>
    );
  }
  return (
    <div className={frame}>
      <Image
        src={m.src}
        alt={messages[locale].work.screenAlt(name)}
        width={m.w}
        height={m.h}
        sizes={detail ? "(min-width: 1100px) 1052px, 100vw" : wide ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 1024px) 350px, 100vw"}
        quality={90}
        className="block h-auto w-full"
      />
    </div>
  );
}
