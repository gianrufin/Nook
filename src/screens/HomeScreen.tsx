import { useMemo, useState } from "react";
import { useNookStore } from "../store/useNookStore";
import { EnergyDial } from "../components/EnergyDial";
import { GraceVessel } from "../components/GraceVessel";
import { WeatherWeek } from "../components/WeatherWeek";
import { RitualChip } from "../components/RitualChip";
import { CheckInSheet } from "../components/CheckInSheet";
import { GracePrompt } from "../components/GracePrompt";
import { ClosingRitual } from "../components/ClosingRitual";
import { greetingFor, dateLabel } from "../lib/greeting";
import type { MoodTag, Ritual } from "../types";

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function HomeScreen() {
  const rituals = useNookStore((s) => s.rituals);
  const days = useNookStore((s) => s.days);
  const grace = useNookStore((s) => s.grace);
  const setEnergy = useNookStore((s) => s.setEnergy);
  const todayRecord = useNookStore((s) => s.todayRecord);
  const completeRitual = useNookStore((s) => s.completeRitual);
  const closeDay = useNookStore((s) => s.closeDay);
  const spendGrace = useNookStore((s) => s.spendGraceForMissedDay);

  const today = todayRecord();
  const [activeRitual, setActiveRitual] = useState<Ritual | null>(null);
  const [showClosing, setShowClosing] = useState(false);

  const yKey = yesterdayKey();
  const yRecord = days[yKey];
  const [gracePromptDismissed, setGracePromptDismissed] = useState(false);
  const showGracePrompt =
    !gracePromptDismissed && yRecord !== undefined && yRecord.completions.length === 0 && !yRecord.graceSpent;

  const now = useMemo(() => new Date(), []);

  return (
    <div className="flex flex-1 flex-col gap-6 px-5 pb-6 pt-4">
      <header className="flex items-center justify-between">
        <div>
          <div className="text-[0.65rem] font-bold uppercase tracking-wide" style={{ color: "var(--text-soft)" }}>
            {dateLabel(now)}
          </div>
          <h1 className="mt-0.5 text-xl font-bold">{greetingFor(now)}</h1>
        </div>
        <button
          type="button"
          onClick={() => setShowClosing(true)}
          className="h-9 w-9 rounded-[11px] border"
          style={{ borderColor: "var(--line)", background: "var(--surface-raised)" }}
          aria-label="Close the day"
        />
      </header>

      <div className="flex items-center justify-center gap-6">
        <EnergyDial value={today.energy} onChange={setEnergy} />
        <GraceVessel grace={grace} />
      </div>

      <WeatherWeek days={days} />

      <div className="flex min-w-0 flex-col gap-3">
        <span className="text-sm font-bold">Today's rituals</span>
        <div className="flex min-w-0 gap-3 overflow-x-auto pb-1">
          {rituals.map((r) => (
            <RitualChip
              key={r.id}
              ritual={r}
              energy={today.energy}
              done={today.completions.includes(r.id)}
              onOpen={() => setActiveRitual(r)}
            />
          ))}
        </div>
      </div>

      {activeRitual && (
        <CheckInSheet
          ritual={activeRitual}
          energy={today.energy}
          onClose={() => setActiveRitual(null)}
          onComplete={(mood: MoodTag | null, text: string) => {
            completeRitual(activeRitual.id, mood, text);
            setActiveRitual(null);
          }}
        />
      )}

      {showGracePrompt && (
        <GracePrompt
          hasGrace={grace > 0}
          onSpend={() => {
            spendGrace(yKey);
            setGracePromptDismissed(true);
          }}
          onDismiss={() => setGracePromptDismissed(true)}
        />
      )}

      {showClosing && (
        <ClosingRitual
          alreadyClosed={today.closed}
          onClose={() => setShowClosing(false)}
          onDone={() => {
            closeDay();
            setShowClosing(false);
          }}
        />
      )}
    </div>
  );
}
