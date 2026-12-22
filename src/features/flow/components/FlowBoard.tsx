import { Fragment, useMemo, type ReactNode, type Ref } from "react";
import type { AidlcCatalog } from "@/core/catalog";
import type { StageId } from "@/core/domain";
import type { ExplorerState } from "@/features/explorer/model";
import { StageHighlighter } from "../model";
import styles from "./Flow.module.css";
import { GateMarker } from "./GateMarker";
import { PhaseSection } from "./PhaseSection";
import { StageCard } from "./StageCard";

interface FlowBoardProps {
  catalog: AidlcCatalog;
  state: ExplorerState;
  onSelectStage: (id: StageId) => void;
  /** Lets overlays (rework arrows) measure cards inside the board. */
  boardRef?: Ref<HTMLDivElement>;
  /** Rendered on top of the phases, e.g. the arrow layer. */
  overlay?: ReactNode;
}

/** All phases, their stages and the gates between them. */
export function FlowBoard({ catalog, state, onSelectStage, boardRef, overlay }: FlowBoardProps) {
  const highlighter = useMemo(() => new StageHighlighter(catalog), [catalog]);

  return (
    <div className={styles.board} ref={boardRef}>
      {overlay}
      {catalog.phases.map((phase) => {
        const gate = catalog.gateAfter(phase.id);
        return (
          <Fragment key={phase.id}>
            <PhaseSection phase={phase}>
              {catalog.stagesOf(phase.id).map((stage) => (
                <StageCard key={stage.id} stage={stage} highlight={highlighter.highlightOf(stage, state)} onSelect={onSelectStage} />
              ))}
            </PhaseSection>
            {gate && <GateMarker gate={gate} status={highlighter.gateStatus(gate, state)} profileKey={state.profileKey} />}
          </Fragment>
        );
      })}
    </div>
  );
}
