import type { SprintStage } from "@/lib/content";

type SprintCardProps = {
  stage: SprintStage;
};

export function SprintCard({ stage }: SprintCardProps) {
  const pillStyles =
    stage.statusType === "teal"
      ? "bg-cycle-teal/10 text-cycle-teal"
      : "bg-priority-amber/10 text-priority-amber";

  return (
    <div
      className="rounded-xl border border-border bg-surface px-4 py-3.5 shadow-sm"
      aria-label={`Sprint card: ${stage.ticketId}, ${stage.phase}, ${stage.status}`}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="font-mono text-xs text-signal-violet">
          {stage.ticketId}
        </span>
        <span className="text-slate/40">·</span>
        <span className="font-mono text-xs text-ink">
          {stage.phase}
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-3">
        <span
          className={`sprint-card-pill inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${pillStyles}`}
        >
          {stage.status}
        </span>
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[10px] font-medium text-paper"
          aria-hidden="true"
        >
          ZA
        </span>
      </div>
    </div>
  );
}
