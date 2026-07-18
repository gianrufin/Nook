import { useMemo } from "react";
import { useNookStore } from "../store/useNookStore";
import { MOOD_TAGS } from "../types";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function EmbersScreen() {
  const reflections = useNookStore((s) => s.reflections);

  const resurfaced = useMemo(() => {
    if (reflections.length === 0) return null;
    const todayWeekday = new Date().getDay();
    const sameWeekday = reflections.filter((r) => new Date(r.date).getDay() === todayWeekday && r.date !== new Date().toISOString().slice(0, 10));
    const pool = sameWeekday.length > 0 ? sameWeekday : reflections;
    return pool[Math.floor(Math.random() * pool.length)];
  }, [reflections]);

  const sorted = [...reflections].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="flex flex-1 flex-col gap-6 px-5 pb-6 pt-4">
      <header>
        <div className="text-[0.65rem] font-bold uppercase tracking-wide" style={{ color: "var(--text-soft)" }}>
          Embers
        </div>
        <h1 className="mt-0.5 text-xl font-bold">What you've written</h1>
      </header>

      {resurfaced && (
        <div className="flex gap-3 rounded-[18px] border p-4" style={{ borderColor: "var(--line)", background: "var(--surface-raised)" }}>
          <div
            className="mt-0.5 h-6 w-6 shrink-0 rounded-full"
            style={{ background: "radial-gradient(circle at 35% 30%, var(--amber), var(--terracotta) 75%)" }}
          />
          <div>
            <p className="text-sm leading-relaxed">
              On {formatDate(resurfaced.date)}, you wrote: <em>&ldquo;{resurfaced.text}&rdquo;</em>
            </p>
            <div className="mt-1 text-[0.6rem] font-bold uppercase tracking-wide" style={{ color: "var(--text-soft)" }}>
              Resurfaced today
            </div>
          </div>
        </div>
      )}

      {sorted.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--text-soft)" }}>
          Nothing here yet. Reflections you write after a ritual will settle here, ready to be re-read.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {sorted.map((r) => (
            <div key={r.id} className="rounded-[16px] border p-3.5" style={{ borderColor: "var(--line)", background: "var(--surface)" }}>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-bold">{r.ritualName}</span>
                <span className="text-[0.62rem]" style={{ color: "var(--text-soft)" }}>
                  {formatDate(r.date)}
                </span>
              </div>
              <p className="text-sm leading-relaxed">{r.text}</p>
              {r.moodTag && (
                <span
                  className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-[0.62rem] font-semibold"
                  style={{ background: "color-mix(in srgb, var(--amber) 30%, transparent)", color: "var(--terracotta-deep)" }}
                >
                  {MOOD_TAGS.find((m) => m.id === r.moodTag)?.label}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
