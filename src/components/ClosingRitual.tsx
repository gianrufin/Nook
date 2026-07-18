interface Props {
  onClose: () => void;
  onDone: () => void;
  alreadyClosed: boolean;
}

export function ClosingRitual({ onClose, onDone, alreadyClosed }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-sm flex-col items-center gap-3 rounded-[28px] p-8 text-center"
        style={{ background: "var(--surface)", boxShadow: "0 20px 50px rgba(var(--shadow-rgb),0.3)" }}
      >
        <div
          className="h-14 w-14 rounded-full"
          style={{ background: "radial-gradient(circle at 35% 30%, var(--amber), var(--terracotta) 75%)", opacity: 0.9 }}
        />
        <h2 className="text-base font-bold">{alreadyClosed ? "Today is closed." : "Today is closing."}</h2>
        <p className="max-w-[220px] text-sm" style={{ color: "var(--text-soft)" }}>
          {alreadyClosed
            ? "Nothing more to do here. Rest well."
            : "No scorecard, no tomorrow to prep for. Just today, ending."}
        </p>
        {alreadyClosed ? (
          <button
            type="button"
            onClick={onClose}
            className="mt-2 rounded-full px-6 py-3 text-sm font-bold"
            style={{ background: "var(--terracotta)", color: "#fbf3ec" }}
          >
            Close
          </button>
        ) : (
          <button
            type="button"
            onClick={onDone}
            className="mt-2 rounded-full px-6 py-3 text-sm font-bold"
            style={{ background: "var(--terracotta)", color: "#fbf3ec" }}
          >
            Let today be today
          </button>
        )}
      </div>
    </div>
  );
}
