import type { StageId } from "@/core/domain";
import type { Anchor } from "./ArrowRouter";

/** Finds where an arrow should attach to a stage: its phase's right edge, at the card's middle. */
export class AnchorLocator {
  private readonly origin: DOMRect;

  constructor(private readonly board: HTMLElement) {
    this.origin = board.getBoundingClientRect();
  }

  locate(stageId: StageId): Anchor | null {
    const card = this.board.querySelector<HTMLElement>(`[data-stage-id="${stageId}"]`);
    const phase = card?.closest<HTMLElement>("[data-phase]");
    if (!card || !phase) return null;
    const cardRect = card.getBoundingClientRect();
    return {
      id: stageId,
      x: phase.getBoundingClientRect().right - this.origin.left,
      y: cardRect.top + cardRect.height / 2 - this.origin.top,
    };
  }
}
