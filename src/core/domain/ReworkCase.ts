import type { StageId } from "./types";

export interface ReworkCaseProps {
  key: string;
  title: string;
  /** Where the problem shows up. */
  fromStageId: StageId;
  /** Where the work goes back to; may equal fromStageId. */
  toStageIds: readonly StageId[];
  effect: string;
  decider: string;
  example?: string;
}

/** A failure scenario and the path back to the stage that fixes it. */
export class ReworkCase {
  readonly key: string;
  readonly title: string;
  readonly fromStageId: StageId;
  readonly toStageIds: readonly StageId[];
  readonly effect: string;
  readonly decider: string;
  readonly example: string | undefined;

  constructor(props: ReworkCaseProps) {
    if (props.toStageIds.length === 0) throw new Error(`Rework ${props.key}: needs at least one target stage`);
    this.key = props.key;
    this.title = props.title;
    this.fromStageId = props.fromStageId;
    this.toStageIds = [...props.toStageIds];
    this.effect = props.effect;
    this.decider = props.decider;
    this.example = props.example;
  }

  touches(stageId: StageId): boolean {
    return this.fromStageId === stageId || this.toStageIds.includes(stageId);
  }

  isSelfLoop(targetId: StageId): boolean {
    return targetId === this.fromStageId;
  }
}
