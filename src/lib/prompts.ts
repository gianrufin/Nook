import type { Category } from "../types";

const PROMPTS: Record<Category, string[]> = {
  movement: [
    "What did your body tell you today?",
    "Where did you feel that, afterward?",
    "What made moving easier or harder today?",
  ],
  mind: [
    "What's sitting with you right now?",
    "What thought kept circling back today?",
    "What did the quiet make room for?",
  ],
  sleep: [
    "What are you setting down before rest?",
    "What's one thing today can wait until tomorrow?",
    "What would make tonight feel easier?",
  ],
  creative: [
    "What surprised you?",
    "What did you almost not make?",
    "What's still unfinished, and is that okay?",
  ],
};

export function promptFor(category: Category, seed: number): string {
  const list = PROMPTS[category];
  return list[seed % list.length];
}
