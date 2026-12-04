"use client";

import { useEffect, useRef } from "react";

// Vídeo sem som em loop que só toca enquanto está na tela
export function LoopVideo({ src, poster, className = "", w, h }: { src: string; poster: string; className?: string; w: number; h: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? void v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} src={src} poster={poster} width={w} height={h} muted loop playsInline preload="none" aria-hidden />
  );
}
