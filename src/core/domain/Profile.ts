import type { StageId } from "./types";

export interface ProfileProps {
  key: string;
  command: string;
  useWhen: string;
  /** "Depth / Test strategy", e.g. "Standard / Minimal". */
  depth: string;
  avoidWhen: string;
  /** Stages run besides phase 0, which every profile runs. */
  stageIds: readonly StageId[];
}

/** A workflow profile (scope): which stages run for one kind of work. */
export class Profile {
  readonly key: string;
  readonly command: string;
  readonly useWhen: string;
  readonly depth: string;
  readonly avoidWhen: string;
  readonly stageIds: ReadonlySet<StageId>;

  constructor(props: ProfileProps) {
    const unique = new Set(props.stageIds);
    if (unique.size !== props.stageIds.length) throw new Error(`Profile ${props.key}: duplicate stage ids`);
    this.key = props.key;
    this.command = props.command;
    this.useWhen = props.useWhen;
    this.depth = props.depth;
    this.avoidWhen = props.avoidWhen;
    this.stageIds = unique;
  }

  get stageCount(): number {
    return this.stageIds.size;
  }

  runs(stageId: StageId): boolean {
    return stageId.startsWith("0.") || this.stageIds.has(stageId);
  }
}
