import type { KeyboardEvent } from "react";
import type { Language } from "./conversation";
import { scenes, type Scene } from "./scenes";
import styles from "./tabs.module.css";

type Props = {
  language: Language;
  active: Scene;
  progress: number;
  select: (index: number) => void;
};

export function DemoTabs({ language, active, progress, select }: Props) {
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = scenes.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0, End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    document.getElementById("tab-" + scenes[next].id)?.focus();
  }

  return <div className={styles.tabs} role="tablist" aria-label={language === "pt" ? "Demonstrações" : "Demos"}>
    {scenes.map((scene, index) => (
      <button type="button" key={scene.id} role="tab" id={"tab-" + scene.id}
        aria-controls="demo-panel" aria-selected={active === scene.id} tabIndex={active === scene.id ? 0 : -1}
        onKeyDown={event => navigate(event, index)} onClick={() => select(index)}>
        {scene[language]}
        {scene.id === active && <span style={{ transform: `scaleX(${progress})` }} />}
      </button>
    ))}
  </div>;
}
