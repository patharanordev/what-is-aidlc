import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";

export interface SharedDocumentProps {
  path: string;
  /** "record", "space" or "every stage". */
  scope: LocalizedTextProps;
  purpose: LocalizedTextProps;
}

/** A file used across stages (state, audit, knowledge). */
export class SharedDocument {
  readonly path: string;
  readonly scope: LocalizedText;
  readonly purpose: LocalizedText;

  constructor(props: SharedDocumentProps) {
    this.path = props.path;
    this.scope = new LocalizedText(props.scope);
    this.purpose = new LocalizedText(props.purpose);
  }

  matches(query: string): boolean {
    const needle = query.trim().toLowerCase();
    return needle.length > 0 && this.path.toLowerCase().includes(needle);
  }
}
