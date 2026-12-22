import type { CSSProperties } from "react";
import { Stage, type StageId } from "@/core/domain";
import { cn } from "@/shared/lib/utils";
import { useI18n } from "@/shared/i18n";
import { Badge } from "@/shared/ui/shadcn";
import type { StageHighlight } from "../model";

interface StageCardProps {
  stage: Stage;
  highlight: StageHighlight;
  onSelect: (id: StageId) => void;
}

/** One clickable stage; highlight flags are exposed as data attributes for CSS and tests. */
export function StageCard({ stage, highlight, onSelect }: StageCardProps) {
  const { t } = useI18n();
  const rework = highlight.rework;
  return (
    <button
      type="button"
      aria-pressed={highlight.selected}
      data-stage-id={stage.id}
      data-dimmed={highlight.dimmed}
      data-role-match={highlight.roleMatch}
      data-document-match={highlight.documentMatch}
      data-rework={rework ?? undefined}
      style={{ "--phase-color": `var(--p${stage.phaseId})` } as CSSProperties}
      onClick={() => onSelect(stage.id)}
      className={cn(
        "relative flex size-full cursor-pointer flex-col rounded-lg border bg-background px-2.5 py-1.5 text-left shadow-xs transition",
        "hover:border-[var(--phase-color)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
        highlight.dimmed && "border-dashed opacity-30",
        highlight.roleMatch && "ring-2 ring-foreground",
        highlight.selected && "border-primary ring-2 ring-primary",
        (rework === "from" || rework === "self") && "border-destructive bg-destructive/10",
        (rework === "to" || rework === "self") && "ring-2 ring-destructive",
      )}
    >
      {(rework || highlight.documentMatch) && (
        <span className="absolute -top-2.5 right-2 flex gap-1">
          {rework && <Badge variant="destructive" className="px-1.5 py-0 text-[10px]">{t.rework[rework]}</Badge>}
          {highlight.documentMatch && <Badge className="bg-[var(--warn)] px-1.5 py-0 text-[10px]">{t.flow.documentFound}</Badge>}
        </span>
      )}
      <span className="text-xs font-bold text-[var(--phase-color)]">{stage.id}</span>
      <span className="line-clamp-2 text-[13px] font-semibold leading-tight">{stage.name}</span>
      <span className="mt-auto truncate text-[11px] text-muted-foreground">
        {t.flow.documentCount(stage.documents.length)} · {stage.lead}
      </span>
    </button>
  );
}
