import { useState } from "react";
import type { MoodTag, Ritual } from "../types";
import { MOOD_TAGS } from "../types";
import { downshiftLabel } from "../lib/downshift";
import { promptFor } from "../lib/prompts";

interface Props {
  ritual: Ritual;
  energy: number;
  onClose: () => void;
  onComplete: (moodTag: MoodTag | null, text: string) => void;
}

export function CheckInSheet({ ritual, energy, onClose, onComplete }: Props) {
  const [mood, setMood] = useState<MoodTag | null>(null);
  const [text, setText] = useState("");
  const prompt = promptFor(ritual.category, ritual.id.charCodeAt(0) + new Date().getDate());
  const doneLabel = downshiftLabel(ritual.category, energy);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-[32px] p-6 pb-8"
        style={{ background: "var(--surface)", boxShadow: "0 -12px 40px rgba(var(--shadow-rgb),0.25)" }}
      >
        <div className="mx-auto mb-5 h-1 w-10 rounded-full" style={{ background: "var(--line)" }} />

        <div className="mb-1 text-xs font-bold" style={{ color: "var(--terracotta)" }}>
          {ritual.name}
        </div>
        <h2 className="mb-5 text-lg font-bold">{doneLabel} — kept.</h2>

        <div className="mb-5">
          <div className="mb-2 text-xs font-bold uppercase tracking-wide" style={{ color: "var(--text-soft)" }}>
            How does that sit with you?
          </div>
          <div className="flex flex-wrap gap-2">
            {MOOD_TAGS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(mood === m.id ? null : m.id)}
                className="rounded-full border px-3 py-1.5 text-xs font-semibold"
                style={{
                  borderColor: mood === m.id ? "var(--terracotta)" : "var(--line)",
                  background: mood === m.id ? "var(--terracotta)" : "var(--surface-raised)",
                  color: mood === m.id ? "#fbf3ec" : "var(--text)",
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-2 text-xs font-bold" style={{ color: "var(--text-soft)" }}>
            {prompt}
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a little, or skip this entirely."
            rows={3}
            className="w-full resize-none rounded-[16px] border p-3 text-sm outline-none"
            style={{ borderColor: "var(--line)", background: "var(--surface-raised)", color: "var(--text)" }}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => onComplete(mood, "")}
            className="flex-1 rounded-full border py-3 text-sm font-semibold"
            style={{ borderColor: "var(--line)", color: "var(--text-soft)" }}
          >
            Skip reflection
          </button>
          <button
            type="button"
            onClick={() => onComplete(mood, text)}
            className="flex-1 rounded-full py-3 text-sm font-bold"
            style={{ background: "var(--terracotta)", color: "#fbf3ec" }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
