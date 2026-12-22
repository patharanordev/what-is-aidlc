import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";
import type { StageId } from "./types";

export interface ReworkCaseProps {
  key: string;
  title: LocalizedTextProps;
  /** Where the problem shows up. */
  fromStageId: StageId;
  /** Where the work goes back to; may equal fromStageId. */
  toStageIds: readonly StageId[];
  effect: LocalizedTextProps;
  decider: LocalizedTextProps;
  example?: LocalizedTextProps;
}

/** A failure scenario and the path back to the stage that fixes it. */
export class ReworkCase {
  readonly key: string;
  readonly title: LocalizedText;
  readonly fromStageId: StageId;
  readonly toStageIds: readonly StageId[];
  readonly effect: LocalizedText;
  readonly decider: LocalizedText;
  readonly example: LocalizedText | undefined;

  constructor(props: ReworkCaseProps) {
    if (props.toStageIds.length === 0) throw new Error(`Rework ${props.key}: needs at least one target stage`);
    this.key = props.key;
    this.title = new LocalizedText(props.title);
    this.fromStageId = props.fromStageId;
    this.toStageIds = [...props.toStageIds];
    this.effect = new LocalizedText(props.effect);
    this.decider = new LocalizedText(props.decider);
    this.example = props.example ? new LocalizedText(props.example) : undefined;
  }

  touches(stageId: StageId): boolean {
    return this.fromStageId === stageId || this.toStageIds.includes(stageId);
  }

  isSelfLoop(targetId: StageId): boolean {
    return targetId === this.fromStageId;
  }
}
