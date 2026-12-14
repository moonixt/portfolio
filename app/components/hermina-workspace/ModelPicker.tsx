import Image from "next/image";
import { Check, Search } from "lucide-react";
import type { SceneProps } from "./scenes";
import styles from "./scenes.module.css";
import { providers } from "./providers";

const models = [["GPT-5.4", "GPT-5.3-Codex", "GPT-5.2"], ["Claude Opus", "Claude Sonnet", "Claude Haiku"]];

export function ModelPicker({ time, language }: SceneProps) {
  const pt = language === "pt";
  const group = time < 2700 ? 0 : 1;
  const selected = time < 5200 ? 0 : 1;
  return <div className={styles.picker}>
    <div className={styles.providers}>
      {providers.map(({ name, icon }, i) => <div key={name} data-cue={i === 1 ? "claude" : undefined} data-selected={i === group}>
        <Image unoptimized width={16} height={16} alt="" src={icon} />
        {name}
      </div>)}
    </div>
    <div className={styles.choices}>
      <strong>{providers[group].name}</strong>
      <span><Search /> {pt ? "Buscar modelos" : "Search models"}</span>
      {models[group].map((model, i) => <div key={model} data-cue={i === 1 ? "sonnet" : undefined} data-selected={selected === i}>
        {model} {selected === i && <Check />}
      </div>)}
    </div>
    <div className={styles.effort}>{pt ? "Raciocínio" : "Reasoning"}
      <span>{pt ? "Baixo" : "Low"}</span>
      <span data-selected={time < 4300}>{pt ? "Médio" : "Medium"}</span>
      <span data-cue="high" data-selected={time >= 4300}>{pt ? "Alto" : "High"}</span>
    </div>
  </div>;
}
