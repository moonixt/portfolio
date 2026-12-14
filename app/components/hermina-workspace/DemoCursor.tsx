import { useLayoutEffect, useRef } from "react";
import type { Scene, SceneProps } from "./scenes";
import { cueAt } from "./cursor";
import styles from "./cursor.module.css";

export function DemoCursor({ scene, time, language }: SceneProps & { scene: Scene }) {
  const cursor = useRef<HTMLDivElement>(null);
  const [start, target, click] = cueAt(scene, time);

  useLayoutEffect(() => {
    const dot = cursor.current;
    const screen = dot?.parentElement;
    if (!dot || !screen) return;

    function locate() {
      if (!dot || !screen) return;
      let node = screen.querySelector<HTMLElement>(`[data-cue="${target}"]`);
      // The bot list collapses on phones. Follow the conversation instead.
      if (target === "scout" && !node?.offsetWidth) node = screen.querySelector('[data-cue="chat"]');
      if (!node?.offsetWidth) return;
      const box = node.getBoundingClientRect();
      const origin = screen.getBoundingClientRect();
      const x = box.left - origin.left + box.width * (target === "input" ? .23 : .52);
      const y = box.top - origin.top + box.height * (target === "editor" ? .34 : .5);
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }

    locate();
    const observer = new ResizeObserver(locate);
    observer.observe(screen);
    return () => observer.disconnect();
  }, [target, language]);

  const pressed = click !== undefined && time >= click && time < click + 400;
  return <div className={styles.cursor} ref={cursor} aria-hidden="true" data-first={start === 0}>
    <span data-pressed={pressed} />
  </div>;
}
