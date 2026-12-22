export interface UnitKindProps {
  key: string;
  /** Our reading of the kind; the docs do not define it. */
  meaning: string;
  /** Which design stages or files the kind changes. */
  effect: string;
}

/** Kind of a unit of work (service, ui, spec, library, packaging). */
export class UnitKind {
  readonly key: string;
  readonly meaning: string;
  readonly effect: string;

  constructor(props: UnitKindProps) {
    this.key = props.key;
    this.meaning = props.meaning;
    this.effect = props.effect;
  }
}
