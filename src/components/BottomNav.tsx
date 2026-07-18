export type Screen = "home" | "embers" | "settings";

const ITEMS: { id: Screen; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "embers", label: "Embers" },
  { id: "settings", label: "Settings" },
];

export function BottomNav({ screen, onChange }: { screen: Screen; onChange: (s: Screen) => void }) {
  return (
    <nav
      className="sticky bottom-0 z-20 flex justify-around border-t px-2 py-2 backdrop-blur"
      style={{ background: "color-mix(in srgb, var(--page-bg) 88%, transparent)", borderColor: "var(--line)" }}
    >
      {ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          className="flex flex-col items-center gap-1 rounded-2xl px-4 py-1.5 text-[0.68rem] font-semibold"
          style={{ color: screen === item.id ? "var(--terracotta)" : "var(--text-soft)" }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: screen === item.id ? "var(--terracotta)" : "transparent" }}
          />
          {item.label}
        </button>
      ))}
    </nav>
  );
}
