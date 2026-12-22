import type { StageId } from "./types";

export interface TermProps {
  key: string;
  title: string;
  summary: string;
  paragraphs: readonly string[];
  /** Optional titled bullet list, e.g. "Differences". */
  bullets?: { heading: string; items: readonly string[] };
  /** Documents worth naming for this concept. */
  documents?: readonly string[];
  stageIds: readonly StageId[];
  /** Show the unit-kind table under the term. */
  showUnitKinds?: boolean;
}

/** A glossary concept such as Intent, Unit or Bolt. */
export class Term {
  readonly key: string;
  readonly title: string;
  readonly summary: string;
  readonly paragraphs: readonly string[];
  readonly bullets: TermProps["bullets"];
  readonly documents: readonly string[];
  readonly stageIds: readonly StageId[];
  readonly showUnitKinds: boolean;

  constructor(props: TermProps) {
    this.key = props.key;
    this.title = props.title;
    this.summary = props.summary;
    this.paragraphs = [...props.paragraphs];
    this.bullets = props.bullets;
    this.documents = [...(props.documents ?? [])];
    this.stageIds = [...props.stageIds];
    this.showUnitKinds = props.showUnitKinds ?? false;
  }

  relatesTo(stageId: StageId): boolean {
    return this.stageIds.includes(stageId);
  }
}
