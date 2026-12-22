import type { PhaseId } from "./types";

export interface PhaseProps {
  id: PhaseId;
  name: string;
  description: string;
  /** CSS color token used as the phase accent. */
  color: string;
}

/** One of the five AI-DLC v2 phases. */
export class Phase {
  readonly id: PhaseId;
  readonly name: string;
  readonly description: string;
  readonly color: string;

  constructor(props: PhaseProps) {
    this.id = props.id;
    this.name = props.name;
    this.description = props.description;
    this.color = props.color;
  }

  get label(): string {
    return `Phase ${this.id}`;
  }
}
