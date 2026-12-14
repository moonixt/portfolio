import { Avatar } from "./Avatar";
import { Bot, CalendarClock, Ellipsis, Inbox, Library, ListFilter, MessagesSquare, Plus, Search, SlidersHorizontal } from "lucide-react";
import type { Scene } from "./scenes";
import type { Frame, Labels } from "./conversation";
import styles from "./workspace.module.css";

const bots = [["Atlas", "16"], ["Scout", "07"], ["Nova", "03"], ["Pixel", "12"], ["Echo", "05"]];

export function BotList({ labels, frame, scene }: { scene: Scene; labels: Labels; frame: Frame }) {
  const previews = [
    frame.busy ? labels.thinking : frame.answer || labels.diagnosis,
    frame.scoutWorking ? labels.thinking : frame.answer && scene !== "routines" ? labels.passed : labels.scout,
    ...labels.previews,
  ];
  return <div className={styles.left}>
    <div className={styles.rail}>
      <Bot data-active={scene !== "library"} /><MessagesSquare />
      <Library data-active={scene === "library"} /><CalendarClock /><Inbox />
      <Avatar id="00" />
    </div>
    <div className={styles.list}>
      <div className={styles.search}><span><Search />{labels.search}<ListFilter /></span><Plus /></div>
      <div className={styles.filters}>{labels.all}<span>{labels.unread}</span><SlidersHorizontal /></div>
      {bots.map(([name, id], i) => (
        <div className={styles.bot} data-cue={i === 1 ? "scout" : undefined} data-selected={i === 0} key={id}>
          <Avatar id={id} working={i === 0 ? frame.busy : i === 1 && frame.scoutWorking} />
          <strong>{name}</strong>
          {i === 0 ? <Ellipsis /> : <small>14:{i === 1 && frame.answer ? 32 : 32 - i}</small>}
          <span>{previews[i]}</span>
        </div>
      ))}
    </div>
  </div>;
}
