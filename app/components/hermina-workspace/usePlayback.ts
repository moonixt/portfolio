import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";
import { advance, scenes } from "./scenes";

const visibilityThreshold = 0.12;
const media = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const query = window.matchMedia(media);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export function usePlayback(container: RefObject<HTMLElement | null>) {
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(media).matches, () => true);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [position, setPosition] = useState({ index: 0, time: 0 });
  const scene = scenes[position.index];
  const playing = visible && !paused && !reduced;

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= visibilityThreshold;
      update();
    }, { threshold: visibilityThreshold });
    observer.observe(target);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [container]);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      setPosition(previous => advance(previous, delta));
    }, 60);
    return () => window.clearInterval(timer);
  }, [playing]);

  return {
    scene, time: reduced ? scene.length : position.time, playing, paused, reduced,
    select: (index: number) => {
      setPosition({ index, time: 0 });
      setPaused(false);
    },
    toggle: () => setPaused(value => !value),
    replay: () => { setPosition(previous => ({ ...previous, time: 0 })); setPaused(false); },
  };
}
