import { useState } from "react";
import { useNookStore } from "../store/useNookStore";
import type { Category } from "../types";

const THEME_OPTIONS: { id: "light" | "dark" | "auto"; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "auto", label: "Auto" },
  { id: "dark", label: "Dark" },
];

const CATEGORY_OPTIONS: { id: Category; label: string }[] = [
  { id: "movement", label: "Movement" },
  { id: "mind", label: "Mind" },
  { id: "sleep", label: "Sleep" },
  { id: "creative", label: "Creative" },
];

export function SettingsScreen() {
  const themeChoice = useNookStore((s) => s.themeChoice);
  const setTheme = useNookStore((s) => s.setTheme);
  const silenceMode = useNookStore((s) => s.silenceMode);
  const toggleSilence = useNookStore((s) => s.toggleSilence);
  const rituals = useNookStore((s) => s.rituals);
  const addRitual = useNookStore((s) => s.addRitual);
  const removeRitual = useNookStore((s) => s.removeRitual);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("mind");

  return (
    <div className="flex flex-1 flex-col gap-7 px-5 pb-6 pt-4">
      <header>
        <div className="text-[0.65rem] font-bold uppercase tracking-wide" style={{ color: "var(--text-soft)" }}>
          Settings
        </div>
        <h1 className="mt-0.5 text-xl font-bold">Your space, your terms</h1>
      </header>

      <section className="flex flex-col gap-2.5">
        <span className="text-sm font-bold">Appearance</span>
        <div className="flex gap-1 rounded-full border p-1" style={{ borderColor: "var(--line)", background: "var(--surface-raised)" }}>
          {THEME_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTheme(opt.id)}
              className="flex-1 rounded-full py-2 text-xs font-bold"
              style={{
                background: themeChoice === opt.id ? "var(--terracotta)" : "transparent",
                color: themeChoice === opt.id ? "#fbf3ec" : "var(--text-soft)",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="flex items-center justify-between gap-4 rounded-[18px] border p-4" style={{ borderColor: "var(--line)", background: "var(--surface-raised)" }}>
        <div>
          <div className="text-sm font-bold">Silence mode</div>
          <p className="mt-1 text-xs" style={{ color: "var(--text-soft)" }}>
            Mutes all nudges. Nothing resets while it's on — Nook just goes quiet and waits.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={silenceMode}
          onClick={toggleSilence}
          className="relative h-7 w-12 shrink-0 rounded-full transition-colors"
          style={{ background: silenceMode ? "var(--terracotta)" : "var(--line)" }}
        >
          <span
            className="absolute top-1 h-5 w-5 rounded-full bg-white transition-[left]"
            style={{ left: silenceMode ? "26px" : "4px" }}
          />
        </button>
      </section>

      <section className="flex flex-col gap-3">
        <span className="text-sm font-bold">Rituals</span>
        <div className="flex flex-col gap-2">
          {rituals.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between rounded-[14px] border px-3.5 py-2.5"
              style={{ borderColor: "var(--line)", background: "var(--surface)" }}
            >
              <div>
                <div className="text-sm font-semibold">{r.name}</div>
                <div className="text-[0.65rem] capitalize" style={{ color: "var(--text-soft)" }}>
                  {r.category}
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeRitual(r.id)}
                className="text-xs font-semibold"
                style={{ color: "var(--terracotta)" }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            addRitual(name.trim(), category, 15);
            setName("");
          }}
          className="mt-1 flex flex-col gap-2.5 rounded-[18px] border p-4"
          style={{ borderColor: "var(--line)", background: "var(--surface-raised)" }}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name it the way you'd say it"
            className="rounded-[14px] border px-3.5 py-2.5 text-sm outline-none"
            style={{ borderColor: "var(--line)", background: "var(--surface)", color: "var(--text)" }}
          />
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_OPTIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className="rounded-full border px-3 py-1.5 text-xs font-semibold"
                style={{
                  borderColor: category === c.id ? "var(--terracotta)" : "var(--line)",
                  background: category === c.id ? "var(--terracotta)" : "var(--surface)",
                  color: category === c.id ? "#fbf3ec" : "var(--text)",
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
          <button type="submit" className="rounded-full py-2.5 text-sm font-bold" style={{ background: "var(--terracotta)", color: "#fbf3ec" }}>
            Add ritual
          </button>
        </form>
      </section>
    </div>
  );
}
