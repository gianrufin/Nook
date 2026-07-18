interface Props {
  hasGrace: boolean;
  onSpend: () => void;
  onDismiss: () => void;
}

export function GracePrompt({ hasGrace, onSpend, onDismiss }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6" onClick={onDismiss}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-[28px] p-6 text-center"
        style={{ background: "var(--surface)", boxShadow: "0 20px 50px rgba(var(--shadow-rgb),0.3)" }}
      >
        <div
          className="mx-auto mb-4 h-12 w-12 rounded-full"
          style={{ background: "radial-gradient(circle at 35% 30%, var(--amber), var(--terracotta) 75%)" }}
        />
        {hasGrace ? (
          <>
            <h2 className="mb-2 text-base font-bold">Yesterday went quiet.</h2>
            <p className="mb-5 text-sm" style={{ color: "var(--text-soft)" }}>
              Spend a grace to keep it from weighing on today — or let it simply be.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onDismiss}
                className="flex-1 rounded-full border py-3 text-sm font-semibold"
                style={{ borderColor: "var(--line)", color: "var(--text-soft)" }}
              >
                Let it be
              </button>
              <button
                type="button"
                onClick={onSpend}
                className="flex-1 rounded-full py-3 text-sm font-bold"
                style={{ background: "var(--terracotta)", color: "#fbf3ec" }}
              >
                Spend a grace
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="mb-2 text-base font-bold">Yesterday went quiet.</h2>
            <p className="mb-5 text-sm" style={{ color: "var(--text-soft)" }}>
              Nothing saved up right now — and that's alright.
            </p>
            <button
              type="button"
              onClick={onDismiss}
              className="w-full rounded-full py-3 text-sm font-bold"
              style={{ background: "var(--terracotta)", color: "#fbf3ec" }}
            >
              Okay
            </button>
          </>
        )}
      </div>
    </div>
  );
}
