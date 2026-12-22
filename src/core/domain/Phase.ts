import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";
import type { PhaseId } from "./types";

export interface PhaseProps {
  id: PhaseId;
  name: string;
  description: LocalizedTextProps;
  /** CSS color token used as the phase accent. */
  color: string;
}

/** One of the five AI-DLC v2 phases. */
export class Phase {
  readonly id: PhaseId;
  readonly name: string;
  readonly description: LocalizedText;
  readonly color: string;

  constructor(props: PhaseProps) {
    this.id = props.id;
    this.name = props.name;
    this.description = new LocalizedText(props.description);
    this.color = props.color;
  }
}
