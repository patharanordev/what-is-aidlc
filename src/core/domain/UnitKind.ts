import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";

export interface UnitKindProps {
  key: string;
  /** Our reading of the kind; the docs do not define it. */
  meaning: LocalizedTextProps;
  /** Which design stages or files the kind changes. */
  effect: LocalizedTextProps;
}

/** Kind of a unit of work (service, ui, spec, library, packaging). */
export class UnitKind {
  readonly key: string;
  readonly meaning: LocalizedText;
  readonly effect: LocalizedText;

  constructor(props: UnitKindProps) {
    this.key = props.key;
    this.meaning = new LocalizedText(props.meaning);
    this.effect = new LocalizedText(props.effect);
  }
}
