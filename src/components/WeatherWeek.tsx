import { useState } from "react";
import type { DayRecord, WeatherKind } from "../types";

function weatherFor(record: DayRecord | undefined): WeatherKind {
  if (!record) return "none";
  if (record.completions.length === 0 && record.energy < 30) return "rest";
  if (record.energy >= 65 && record.completions.length > 0) return "sun";
  if (record.energy >= 35) return "cloud";
  return "rain";
}

function iconClasses(kind: WeatherKind): string {
  switch (kind) {
    case "sun":
      return "bg-[radial-gradient(circle_at_35%_30%,#fff,var(--amber)_65%)] shadow-[0_0_10px_2px_rgba(252,209,114,0.55)]";
    case "cloud":
      return "bg-(--lavender) opacity-75";
    case "rain":
      return "bg-(--rain) opacity-60";
    case "rest":
      return "border-[1.5px] border-dashed border-(--line) bg-(--surface-raised)";
    default:
      return "border border-dashed border-(--line) bg-transparent opacity-40";
  }
}

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export function WeatherWeek({ days }: { days: Record<string, DayRecord> }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const today = new Date();
  const cells = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { key, label: DAY_LABELS[d.getDay()], record: days[key] };
  });

  return (
    <div className="rounded-[20px] border p-4" style={{ borderColor: "var(--line)", background: "var(--surface-raised)" }}>
      <div className="mb-3 text-xs font-bold">This week</div>
      <div className="flex justify-between gap-1.5">
        {cells.map((c, i) => {
          const kind = weatherFor(c.record);
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              className="flex flex-1 flex-col items-center gap-1.5"
              aria-label={`${c.label}: ${kind}`}
            >
              <span className="text-[0.6rem] font-bold uppercase" style={{ color: "var(--text-soft)" }}>
                {c.label}
              </span>
              <span className={`h-8 w-8 rounded-full ${iconClasses(kind)}`} />
            </button>
          );
        })}
      </div>
      {openIdx !== null && (
        <div className="mt-3 rounded-[14px] px-3 py-2 text-xs" style={{ background: "var(--surface)", color: "var(--text-soft)" }}>
          {cells[openIdx].record
            ? `Energy ${cells[openIdx].record!.energy}% · ${cells[openIdx].record!.completions.length} ritual${cells[openIdx].record!.completions.length === 1 ? "" : "s"} kept`
            : "No record for this day yet."}
        </div>
      )}
    </div>
  );
}
