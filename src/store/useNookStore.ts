import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DayRecord, MoodTag, Reflection, Ritual } from "../types";

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_RITUALS: Ritual[] = [
  { id: "r1", name: "Morning glimmer", category: "mind", baseMinutes: 10 },
  { id: "r2", name: "Move a little", category: "movement", baseMinutes: 30 },
  { id: "r3", name: "Evening wind-down", category: "sleep", baseMinutes: 15 },
  { id: "r4", name: "Read a little", category: "creative", baseMinutes: 20 },
];

interface NookState {
  rituals: Ritual[];
  days: Record<string, DayRecord>;
  reflections: Reflection[];
  grace: number;
  themeChoice: "light" | "dark" | "auto";
  silenceMode: boolean;

  setTheme: (t: "light" | "dark" | "auto") => void;
  toggleSilence: () => void;

  setEnergy: (energy: number) => void;
  todayRecord: () => DayRecord;

  addRitual: (name: string, category: Ritual["category"], baseMinutes: number) => void;
  removeRitual: (id: string) => void;

  completeRitual: (ritualId: string, moodTag: MoodTag | null, text: string) => void;
  closeDay: () => void;
  spendGraceForMissedDay: (date: string) => boolean;
}

export const useNookStore = create<NookState>()(
  persist(
    (set, get) => ({
      rituals: DEFAULT_RITUALS,
      days: {},
      reflections: [],
      grace: 0,
      themeChoice: "auto",
      silenceMode: false,

      setTheme: (t) => set({ themeChoice: t }),
      toggleSilence: () => set((s) => ({ silenceMode: !s.silenceMode })),

      setEnergy: (energy) =>
        set((s) => {
          const key = todayKey();
          const existing = s.days[key];
          const record: DayRecord = existing
            ? { ...existing, energy }
            : { date: key, energy, completions: [], moodTags: [], closed: false, graceSpent: false };
          return { days: { ...s.days, [key]: record } };
        }),

      todayRecord: () => {
        const key = todayKey();
        return (
          get().days[key] ?? {
            date: key,
            energy: 60,
            completions: [],
            moodTags: [],
            closed: false,
            graceSpent: false,
          }
        );
      },

      addRitual: (name, category, baseMinutes) =>
        set((s) => ({
          rituals: [...s.rituals, { id: crypto.randomUUID(), name, category, baseMinutes }],
        })),

      removeRitual: (id) => set((s) => ({ rituals: s.rituals.filter((r) => r.id !== id) })),

      completeRitual: (ritualId, moodTag, text) =>
        set((s) => {
          const key = todayKey();
          const existing = s.days[key];
          const base: DayRecord = existing ?? {
            date: key,
            energy: 60,
            completions: [],
            moodTags: [],
            closed: false,
            graceSpent: false,
          };
          if (base.completions.includes(ritualId)) return {};
          const ritual = s.rituals.find((r) => r.id === ritualId);
          const nextReflections = text.trim()
            ? [
                ...s.reflections,
                {
                  id: crypto.randomUUID(),
                  ritualId,
                  ritualName: ritual?.name ?? "Ritual",
                  date: key,
                  moodTag,
                  text: text.trim(),
                },
              ]
            : s.reflections;
          return {
            days: {
              ...s.days,
              [key]: {
                ...base,
                completions: [...base.completions, ritualId],
                moodTags: moodTag ? [...base.moodTags, moodTag] : base.moodTags,
              },
            },
            reflections: nextReflections,
            grace: s.grace + 1,
          };
        }),

      closeDay: () =>
        set((s) => {
          const key = todayKey();
          const existing = s.days[key];
          const base: DayRecord = existing ?? {
            date: key,
            energy: 60,
            completions: [],
            moodTags: [],
            closed: false,
            graceSpent: false,
          };
          return { days: { ...s.days, [key]: { ...base, closed: true } } };
        }),

      spendGraceForMissedDay: (date) => {
        const s = get();
        if (s.grace <= 0) return false;
        const existing = s.days[date];
        if (!existing || existing.completions.length > 0 || existing.graceSpent) return false;
        set({
          grace: s.grace - 1,
          days: { ...s.days, [date]: { ...existing, graceSpent: true } },
        });
        return true;
      },
    }),
    { name: "nook-store" },
  ),
);
