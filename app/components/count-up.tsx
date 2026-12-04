"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/locale";
import { intlLocale } from "@/lib/locale";

// Conta de 0 até o valor quando entra na tela. Sem JS ou com "reduzir movimento", mostra o valor final.
export function CountUp({ to, locale, duration = 1600, delay = 0, className }: { to: number; locale: Locale; duration?: number; delay?: number; className?: string }) {
  const format = (n: number) => new Intl.NumberFormat(intlLocale(locale)).format(n);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const formatInEffect = (n: number) => new Intl.NumberFormat(intlLocale(locale)).format(n);
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = "0";
    let raf = 0;
    let timer = 0;
    const run = () => {
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p); // easeOutExpo
        el.textContent = formatInEffect(Math.round(to * e));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(run, delay);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, duration, delay, locale]);
  return (
    <span ref={ref} className={className} aria-label={format(to)}>
      {format(to)}
    </span>
  );
}
