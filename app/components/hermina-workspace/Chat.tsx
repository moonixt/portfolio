import Image from "next/image";
import { ArrowUp, Copy, Forward, Mic, Plus, Reply, Square } from "lucide-react";
import { ModelPicker } from "./ModelPicker";
import { Avatar } from "./Avatar";
import type { SceneProps } from "./scenes";
import type { Frame, Labels } from "./conversation";
import styles from "./workspace.module.css";

function Message({ text, user, streaming }: { text: string; user?: boolean; streaming?: boolean }) {
  return <div className={styles.message} data-user={!!user}>
    <div>{text}</div>
    {!streaming && <span><Copy /><Reply /><Forward /></span>}
  </div>;
}

export function Chat({ labels, frame, model, gemini }: { gemini: boolean; labels: Labels; frame: Frame; model?: SceneProps }) {
  const icon = gemini ? "/engines/gemini.svg" : model && model.time >= 6200 ? "/engines/claude.svg" : "/engines/codex.svg?v=chatgpt";
  return <div className={styles.chat}>
    <div className={styles.title}><Avatar id="16" />Atlas</div>
    <div className={styles.messages} data-cue="chat">
      <Message text={labels.question} user />
      {frame.diagnosis && <Message text={frame.diagnosis} streaming={frame.diagnosis !== labels.diagnosis} />}
      {frame.sent && <Message text={labels.prompt} user />}
      {frame.working && <div className={styles.thinking}>
        <Avatar id="16" working /><i /><i /><i /> {labels.thinking} {frame.elapsed}s
      </div>}
      {frame.answer && <Message text={frame.answer} streaming={!frame.done} />}
    </div>
    {model && model.time >= 1100 && model.time < 6200 && <ModelPicker {...model} />}
    <div className={styles.composer}>
      <Plus />
      <span data-cue="input">{frame.draft ? <span className={styles.typing}>{frame.draft}</span> : labels.placeholder}</span>
      <Image data-cue="model" src={icon} width={18} height={18} alt="" unoptimized />
      <span data-cue="send">{frame.draft ? <ArrowUp /> : frame.busy ? <Square fill="currentColor" /> : <Mic />}</span>
    </div>
  </div>;
}
