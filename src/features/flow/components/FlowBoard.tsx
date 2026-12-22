"use client";

import { useMemo, useRef } from "react";
import { ReactFlowProvider } from "@xyflow/react";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import type { AidlcCatalog } from "@/core/catalog";
import type { PhaseId, StageId } from "@/core/domain";
import type { ExplorerState } from "@/features/explorer/model";
import { useElementWidth, useMediaQuery } from "@/shared/hooks";
import { useI18n } from "@/shared/i18n";
import { Button } from "@/shared/ui/shadcn";
import { FlowGraphBuilder, HorizontalLayout, VerticalLayout, type FlowGraph } from "../model";
import { FlowCanvas } from "./FlowCanvas";
import { FlowContext } from "./FlowContext";

/** Main flow on top: phases and gates; open a phase to see its stages. */

interface FlowBoardProps {
  catalog: AidlcCatalog;
  state: ExplorerState;
  onSelectStage: (id: StageId) => void;
  onTogglePhase: (id: PhaseId) => void;
  onExpandAll: (ids: readonly PhaseId[]) => void;
  onCollapseAll: () => void;
}

const NARROW = "(max-width: 900px)";
/** Canvas height on wide screens: fits the open groups but never takes over the page. */
const MIN_HEIGHT = 180;
const MAX_HEIGHT = 620;

/** Main flow on top (phases and gates); open a phase to see its stages, click a stage for details. */
export function FlowBoard({ catalog, state, onSelectStage, onTogglePhase, onExpandAll, onCollapseAll }: FlowBoardProps) {
  const { t } = useI18n();
  const narrow = useMediaQuery(NARROW);
  const frame = useRef<HTMLDivElement>(null);
  const width = useElementWidth(frame);

  const builder = useMemo(() => new FlowGraphBuilder(catalog, narrow ? new VerticalLayout() : new HorizontalLayout()), [catalog, narrow]);
  const graph = useMemo(() => builder.build(state), [builder, state]);
  const scale = narrow && width > 0 ? Math.min(1, (width - 16) / graph.width) : 1;
  const height = narrow ? graph.height * scale + 24 : Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, graph.height + 56));
  const focus = useMemo(() => reworkFocus(graph), [graph]);
  const context = useMemo(
    () => ({ catalog, direction: builder.direction, profileKey: state.profileKey, onSelectStage, onTogglePhase }),
    [catalog, builder, state.profileKey, onSelectStage, onTogglePhase],
  );

  return (
    <section className="mb-4" aria-label={t.flow.canvas}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="m-0 text-[13px] text-muted-foreground">{t.flow.hint}</p>
        <div className="flex gap-1.5">
          <Button variant="outline" size="sm" onClick={() => onExpandAll(builder.phaseIds)}>
            <ChevronsUpDown /> {t.flow.expandAll}
          </Button>
          <Button variant="outline" size="sm" onClick={onCollapseAll} disabled={state.expanded.size === 0}>
            <ChevronsDownUp /> {t.flow.collapseAll}
          </Button>
        </div>
      </div>
      <div ref={frame} className="overflow-hidden rounded-xl border bg-card" style={{ height }} data-direction={builder.direction}>
        <FlowContext.Provider value={context}>
          <ReactFlowProvider>
            <FlowCanvas graph={graph} expanded={state.expanded} interactive={!narrow} scale={scale} width={width} focus={focus} />
          </ReactFlowProvider>
        </FlowContext.Provider>
      </div>
    </section>
  );
}

/** Both ends of the drawn rework arrows, so the view shows the whole path. */
function reworkFocus(graph: FlowGraph): string[] {
  return [...new Set(graph.edges.filter((e) => e.kind === "rework").flatMap((e) => [e.source, e.target]))];
}
