import type { Ritual } from "../types";
import { downshiftLabel, isSoftened } from "../lib/downshift";

interface Props {
  ritual: Ritual;
  energy: number;
  done: boolean;
  onOpen: () => void;
}

const CATEGORY_GRADIENT: Record<string, string> = {
  movement: "linear-gradient(150deg, var(--amber), var(--terracotta))",
  mind: "linear-gradient(150deg, var(--lavender), var(--terracotta))",
  sleep: "linear-gradient(150deg, var(--terracotta-deep), var(--terracotta))",
  creative: "linear-gradient(150deg, var(--amber), var(--lavender))",
};

export function RitualChip({ ritual, energy, done, onOpen }: Props) {
  const label = downshiftLabel(ritual.category, energy);
  const softened = isSoftened(ritual.category, energy);

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={done}
      className="flex w-[128px] shrink-0 flex-col gap-2 rounded-[18px] border p-3 text-left transition-transform active:scale-[0.97] disabled:active:scale-100"
      style={{
        borderColor: "var(--line)",
        background: done ? "var(--surface)" : "var(--surface-raised)",
        opacity: done ? 0.6 : 1,
      }}
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-[9px] text-xs font-bold text-white"
        style={{ background: CATEGORY_GRADIENT[ritual.category] }}
      >
        {done ? "✓" : ""}
      </span>
      <span className="text-[0.8rem] font-bold leading-tight">{ritual.name}</span>
      <span className="text-[0.68rem] leading-snug" style={{ color: "var(--text-soft)" }}>
        {label}
        {softened && <span style={{ color: "var(--terracotta)" }}> · softened</span>}
      </span>
    </button>
  );
}
