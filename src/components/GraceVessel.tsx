export function GraceVessel({ grace }: { grace: number }) {
  // visual fill saturates softly; the true count is always shown in text, never hidden.
  const fillPct = Math.min(92, 14 + grace * 9);

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative h-[100px] w-[68px] overflow-hidden rounded-t-[18px] rounded-b-[26px] border-2"
        style={{ borderColor: "var(--line)", background: "var(--surface-raised)" }}
      >
        <div
          className="absolute inset-x-0 bottom-0 transition-[height] duration-700 ease-out"
          style={{
            height: `${fillPct}%`,
            background: "linear-gradient(180deg, var(--amber), var(--terracotta))",
            boxShadow: "inset 0 0 14px 2px rgba(252,209,114,0.45)",
          }}
        />
      </div>
      <div className="text-center">
        <span className="block text-sm font-bold tabular-nums">{grace}</span>
        <span className="text-[0.62rem] font-semibold uppercase tracking-wide" style={{ color: "var(--text-soft)" }}>
          grace held
        </span>
      </div>
    </div>
  );
}
