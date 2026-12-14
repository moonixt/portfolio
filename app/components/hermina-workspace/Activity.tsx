import { ChevronRight, CircleCheck, Clock, LoaderCircle, Pencil, X } from "lucide-react";
import { Soul } from "./Soul";
import type { SceneProps } from "./scenes";
import { Avatar } from "./Avatar";
import type { Frame, Labels } from "./conversation";
import styles from "./workspace.module.css";

export function Activity({ labels, frame, soul, schedule }: { schedule?: string; labels: Labels; frame: Frame; soul?: SceneProps }) {
  if (soul && soul.time >= 2900) return <div className={styles.activity}><Soul {...soul} /></div>;
  return <div className={styles.activity}>
    <X />
    <div className={styles.profile}>
      <div><Avatar id="16" /><Pencil /></div>
      <strong>Atlas</strong>
      <span>{labels.title}</span>
    </div>
    <div className={styles.tabs} data-settings={!!soul}><span>{labels.activity}</span><span data-cue="settings">{labels.settings}</span></div>
    {soul ? <Soul {...soul} /> : <>
      <Steps frame={frame} labels={labels} />
      <div className={styles.routine}>
        {schedule ? <strong><Clock />{schedule}</strong> : <>{labels.empty}<span>{labels.routine}</span></>}
      </div>
    </>}
  </div>;
}

function Steps({ labels, frame }: { labels: Labels; frame: Frame }) {
  const working = frame.busy;
  return <>
    <div className={styles.status} data-working={working}>{working ? labels.working : labels.answered}</div>
    <div className={styles.request} key={String(frame.sent)}>
      <strong>{labels.request}<time>{frame.sent ? "14:32" : "14:31"}</time><ChevronRight /></strong>
      {frame.sent ? labels.prompt : labels.question}
    </div>
    {frame.steps > 0 && <div className={styles.steps}>
      {labels.steps} · {frame.steps}
      {labels.actions.slice(0, frame.steps).map((action, i) =>
        <div key={action}>
          {frame.working && i === frame.steps - 1 ? <LoaderCircle className={styles.spinner} /> : <CircleCheck />}
          {action}<time>14:32</time><ChevronRight />
        </div>
      )}
    </div>}
    {!working && <div className={styles.result}>
      <strong>{labels.reply}<time>{frame.done ? "14:32" : "14:31"}</time><ChevronRight /></strong>
      {frame.done ? labels.answer : labels.diagnosis}
    </div>}
  </>;
}
