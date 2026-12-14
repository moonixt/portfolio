import type { Scene } from "./scenes";

type Cue = [start: number, target: string, click?: number];

// The cursor approaches each control before the mock applies the action.
export const cues: Record<Scene, Cue[]> = {
  team: [[0, "chat"], [1450, "input", 2500], [4450, "send", 5730], [6600, "chat"], [8800, "scout"], [11900, "chat"]],
  models: [[0, "model", 1030], [1200, "claude", 2630], [3100, "high", 4230], [4390, "sonnet", 5130], [6250, "model"]],
  soul: [[0, "settings"], [900, "instructions", 2830], [2950, "editor"], [6600, "save", 8200]],
  library: [[0, "search", 1700], [4550, "filter", 6030], [6350, "file"]],
  routines: [[0, "input", 580], [3490, "send", 4340], [5250, "chat"]],
};

export function cueAt(scene: Scene, time: number) {
  const timeline = cues[scene];
  return timeline.findLast(([start]) => time >= start) ?? timeline[0];
}
