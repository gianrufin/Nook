interface Props {
  value: number;
  onChange: (v: number) => void;
}

function labelFor(v: number): string {
  if (v < 20) return "running low";
  if (v < 40) return "tender";
  if (v < 60) return "steady";
  if (v < 80) return "good";
  return "full";
}

export function EnergyDial({ value, onChange }: Props) {
  const angle = (value / 100) * 360;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative h-[132px] w-[132px] rounded-full"
        style={{
          background: `conic-gradient(var(--terracotta) 0deg ${angle}deg, var(--line) ${angle}deg 360deg)`,
        }}
      >
        <div
          className="absolute inset-[11px] flex items-center justify-center rounded-full"
          style={{
            background: "var(--surface)",
            boxShadow: "inset 2px 2px 6px rgba(var(--shadow-rgb),0.18)",
          }}
        >
          <div className="text-center">
            <span className="block text-2xl font-extrabold tabular-nums">{value}%</span>
            <span className="text-[0.65rem] uppercase tracking-wide" style={{ color: "var(--text-soft)" }}>
              {labelFor(value)}
            </span>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Today's energy"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
    </div>
  );
}
