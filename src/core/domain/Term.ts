import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";
import type { StageId } from "./types";

export interface TermProps {
  key: string;
  title: LocalizedTextProps;
  summary: LocalizedTextProps;
  paragraphs: readonly LocalizedTextProps[];
  /** Optional titled bullet list, e.g. "Differences". */
  bullets?: { heading: LocalizedTextProps; items: readonly LocalizedTextProps[] };
  /** Documents worth naming for this concept. */
  documents?: readonly string[];
  stageIds: readonly StageId[];
  /** Show the unit-kind table under the term. */
  showUnitKinds?: boolean;
}

export interface TermBullets {
  heading: LocalizedText;
  items: readonly LocalizedText[];
}

/** A glossary concept such as Intent, Unit or Bolt. */
export class Term {
  readonly key: string;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly paragraphs: readonly LocalizedText[];
  readonly bullets: TermBullets | undefined;
  readonly documents: readonly string[];
  readonly stageIds: readonly StageId[];
  readonly showUnitKinds: boolean;

  constructor(props: TermProps) {
    this.key = props.key;
    this.title = new LocalizedText(props.title);
    this.summary = new LocalizedText(props.summary);
    this.paragraphs = props.paragraphs.map((p) => new LocalizedText(p));
    this.bullets = props.bullets && {
      heading: new LocalizedText(props.bullets.heading),
      items: props.bullets.items.map((i) => new LocalizedText(i)),
    };
    this.documents = [...(props.documents ?? [])];
    this.stageIds = [...props.stageIds];
    this.showUnitKinds = props.showUnitKinds ?? false;
  }

  relatesTo(stageId: StageId): boolean {
    return this.stageIds.includes(stageId);
  }
}
