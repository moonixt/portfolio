"use client";

import { useLayoutEffect, useRef } from "react";

const GLYPHS = "!@#$%^&*()_+-=[]{};:,.<>/?~0123456789|\\";

type Segment = { text: string; className?: string };

// Texto que "decodifica": o que ainda não foi revelado aparece como símbolos aleatórios em fonte
// monoespaçada e vira letra da esquerda para a direita. A largura de cada letra é travada antes de começar,
// então a quebra de linha não muda durante o efeito.
export function Scramble({
  segments,
  delay = 0,
  duration = 1200,
  className,
}: {
  segments: Segment[];
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const root = useRef<HTMLSpanElement>(null);
  const full = segments.map((s) => s.text).join("");

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-c]"));
    const finals = chars.map((c) => c.textContent ?? "");
    const lastSwap = new Array(chars.length).fill(0);
    chars.forEach((c) => {
      c.style.width = `${c.getBoundingClientRect().width}px`;
    });

    const scramble = (i: number, now: number, lead: boolean) => {
      const c = chars[i];
      if (now - lastSwap[i] > 55) {
        c.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        lastSwap[i] = now;
      }
      c.style.fontFamily = "var(--font-geist-mono), ui-monospace, monospace";
      c.style.opacity = lead ? "0.85" : "0.4";
    };
    const settle = (i: number) => {
      const c = chars[i];
      c.textContent = finals[i];
      c.style.fontFamily = "";
      c.style.opacity = "";
    };

    // antes do primeiro quadro, já mostra símbolos para não piscar o texto final
    chars.forEach((_, i) => scramble(i, performance.now(), false));

    const start = performance.now() + delay;
    const n = chars.length;
    const done = new Array(n).fill(false);
    let raf = 0;
    const tick = (now: number) => {
      const cursor = Math.max(0, ((now - start) / duration) * n);
      let left = 0;
      for (let i = 0; i < n; i++) {
        if (done[i]) continue;
        if (cursor >= i + 1) {
          settle(i);
          done[i] = true;
        } else {
          scramble(i, now, i < cursor + 3 && now >= start);
          left++;
        }
      }
      if (left > 0) raf = requestAnimationFrame(tick);
      else chars.forEach((c) => (c.style.width = ""));
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      chars.forEach((c, i) => {
        settle(i);
        c.style.width = "";
      });
    };
  }, [delay, duration, full]);

  return (
    <span className={className}>
      <span className="sr-only">{full}</span>
      <span ref={root} aria-hidden>
        {segments.map((seg, si) => (
          <span key={si} className={seg.className}>
            {seg.text.split(/(\s+)/).map((w, wi) =>
              /^\s+$/.test(w) || w === "" ? (
                w
              ) : (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {Array.from(w).map((ch, ci) => (
                    <span key={ci} data-c className="inline-block text-center">
                      {ch}
                    </span>
                  ))}
                </span>
              ),
            )}
          </span>
        ))}
      </span>
    </span>
  );
}
