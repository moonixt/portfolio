"use client";

import { useRef } from "react";
import { Maximize2, Pause, Play, RotateCcw } from "lucide-react";
import { copy, duration, frameAt, type Language } from "./conversation";
import { descriptions } from "./scenes";
import { DemoTabs } from "./DemoTabs";
import { Library } from "./Library";
import { routineCopy, routineFrameAt } from "./routine";
import { usePlayback } from "./usePlayback";
import { BotList } from "./BotList";
import { DemoCursor } from "./DemoCursor";
import { ProviderUsage } from "./ProviderUsage";
import { Chat } from "./Chat";
import { Activity } from "./Activity";
import styles from "./workspace.module.css";

export function WorkspaceDemo({ language }: { language: Language }) {
  const container = useRef<HTMLElement>(null);
  const playback = usePlayback(container);
  const { scene, time } = playback;
  const routine = scene.id === "routines" ? routineCopy[language] : undefined;
  const labels = routine ? { ...copy[language], ...routine } : copy[language];
  const frame = routine ? routineFrameAt(time, labels) : frameAt(scene.id === "team" ? time : duration, labels);
  const example = { language, time };
  const pauseLabel = playback.paused ? labels.play : labels.pause;
  return (
    <figure className={styles.demo} ref={container}>
      <DemoTabs active={scene.id} language={language} select={playback.select} progress={time / scene.length} />
      <div role="tabpanel" id="demo-panel" aria-labelledby={"tab-" + scene.id}>
        <div className={styles.screen} data-playing={playback.playing} data-scene={scene.id}>
          <div className={styles.scene} aria-hidden="true" key={"content-" + scene.id}>
            <BotList labels={labels} frame={frame} scene={scene.id} />
            {scene.id === "library" ? <Library {...example} /> : <>
              <Chat gemini={!!routine} labels={labels} frame={frame} model={scene.id === "models" ? example : undefined} />
              <Activity schedule={frame.done ? routine?.schedule : undefined} labels={labels} frame={frame} soul={scene.id === "soul" ? example : undefined} />
            </>}
          </div>
          {!playback.reduced && <DemoCursor key={scene.id} scene={scene.id} time={time} language={language} />}
          <ProviderUsage language={language} />
        </div>
        <span className={styles.transcript}>
          {scene.id === "team" ? [labels.question, labels.diagnosis, labels.prompt, labels.answer].join(" ") : descriptions[scene.id][language]}
        </span>
      </div>
      <figcaption className={styles.caption}>
        <span>{scene.id === "team" ? labels.caption : scene[language]}</span>
        {!playback.reduced && <>
          <button type="button" aria-label={pauseLabel} title={pauseLabel} onClick={playback.toggle}>
            {playback.paused ? <Play /> : <Pause />}
          </button>
          <button type="button" aria-label={labels.replay} title={labels.replay} onClick={playback.replay}>
            <RotateCcw />
          </button>
        </>}
        {scene.id === "team" && <a href={`/hermina-workspace-${language}.jpg?v=gemini`} aria-label={labels.enlarge} title={labels.enlarge}>
          <Maximize2 />
        </a>}
      </figcaption>
    </figure>
  );
}
