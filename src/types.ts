export type Category = "movement" | "mind" | "sleep" | "creative";

export type MoodTag = "peaceful" | "tender" | "steady" | "weary" | "restless";

export const MOOD_TAGS: { id: MoodTag; label: string }[] = [
  { id: "peaceful", label: "Peaceful" },
  { id: "tender", label: "Tender" },
  { id: "steady", label: "Steady" },
  { id: "weary", label: "Weary" },
  { id: "restless", label: "Restless" },
];

export interface Ritual {
  id: string;
  name: string;
  category: Category;
  baseMinutes: number;
}

export interface Reflection {
  id: string;
  ritualId: string;
  ritualName: string;
  date: string; // yyyy-mm-dd
  moodTag: MoodTag | null;
  text: string;
}

export interface DayRecord {
  date: string; // yyyy-mm-dd
  energy: number; // 0-100, last set value that day
  completions: string[]; // ritual ids completed
  moodTags: MoodTag[];
  closed: boolean;
  graceSpent: boolean;
}

export type WeatherKind = "sun" | "cloud" | "rain" | "rest" | "none";
