import { ArrowLeft, Brain, ChevronRight, FileText, Folder, Sparkles } from "lucide-react";
import { typed, type SceneProps } from "./scenes";
import styles from "./scenes.module.css";

export function Soul({ time, language }: SceneProps) {
  const pt = language === "pt";
  const topics = pt ? ["Instruções", "Memória", "Skills", "Arquivos"] : ["Instructions", "Memory", "Skills", "Files"];
  const instruction = pt
    ? "Antes de alterar o checkout, reproduza o erro. Peça ao Scout para testar em uma conexão lenta."
    : "Reproduce the bug before changing checkout. Ask Scout to test on a slow connection.";
  if (time < 2900) return <div className={styles.soul}>
    <small>{pt ? "Cérebro" : "Brain"}</small>
    <div><Brain /> Codex · GPT-5.4 <ChevronRight /></div>
    <small>Soul</small>
    {[FileText, Brain, Sparkles, Folder].map((Icon, i) =>
      <div key={topics[i]} data-cue={i === 0 ? "instructions" : undefined} data-selected={time > 1300 && i === 0}><Icon /> {topics[i]} <ChevronRight /></div>)}
  </div>;
  return <div className={styles.editor}>
    <strong><ArrowLeft /> {topics[0]}</strong>
    <small>Markdown</small>
    <div data-cue="editor">{typed(instruction, time - 2900, 3900)}</div>
    <span data-cue="save" data-ready={time > 6800}>{pt ? "Salvar instruções" : "Save instructions"}</span>
  </div>;
}
