export interface SharedDocumentProps {
  path: string;
  /** "record", "space" or "every stage". */
  scope: string;
  purpose: string;
}

/** A file used across stages (state, audit, knowledge). */
export class SharedDocument {
  readonly path: string;
  readonly scope: string;
  readonly purpose: string;

  constructor(props: SharedDocumentProps) {
    this.path = props.path;
    this.scope = props.scope;
    this.purpose = props.purpose;
  }

  matches(query: string): boolean {
    const needle = query.trim().toLowerCase();
    return needle.length > 0 && this.path.toLowerCase().includes(needle);
  }
}
