import type { Category } from "../types";

interface DownshiftTemplate {
  low: string;
  mid: string;
  full: string;
}

// Rule-based scaling library, keyed by category. Energy 0-100 picks a tier.
const TEMPLATES: Record<Category, DownshiftTemplate> = {
  movement: { low: "A 2 min stretch", mid: "A 10 min walk", full: "Full workout" },
  mind: { low: "One slow breath", mid: "5 min quiet sit", full: "Full meditation" },
  sleep: { low: "Lights out early", mid: "Wind-down routine", full: "Full sleep ritual" },
  creative: { low: "Doodle for a minute", mid: "15 min of the thing", full: "Full session" },
};

export function tierForEnergy(energy: number): "low" | "mid" | "full" {
  if (energy < 34) return "low";
  if (energy < 70) return "mid";
  return "full";
}

export function downshiftLabel(category: Category, energy: number): string {
  const tier = tierForEnergy(energy);
  return TEMPLATES[category][tier];
}

export function isSoftened(_category: Category, energy: number): boolean {
  return tierForEnergy(energy) !== "full";
}
