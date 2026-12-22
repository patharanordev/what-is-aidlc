import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";

/** How closely a sample follows the AI-DLC docs. */
export const FIDELITIES = ["documented", "named", "guessed"] as const;
/**
 * documented: the docs describe this format.
 * named: the file name and place are real, the content is ours.
 * guessed: the docs do not show the format at all.
 */
export type Fidelity = (typeof FIDELITIES)[number];

export interface SampleFileProps {
  /** Full example path, e.g. "aidlc/spaces/default/intents/<dir>/aidlc-state.md". */
  path: string;
  content: string;
  fidelity: Fidelity;
  /** What the file is for and what in it is real. */
  note: LocalizedTextProps;
}

/** One example file as AI-DLC would write it. */
export class SampleFile {
  readonly path: string;
  readonly content: string;
  readonly fidelity: Fidelity;
  readonly note: LocalizedText;

  constructor(props: SampleFileProps) {
    if (props.path.trim() === "") throw new RangeError("Sample file needs a path");
    if (!(FIDELITIES as readonly string[]).includes(props.fidelity)) {
      throw new RangeError(`Unknown fidelity "${props.fidelity}" for ${props.path}`);
    }
    this.path = props.path;
    this.content = props.content;
    this.fidelity = props.fidelity;
    this.note = new LocalizedText(props.note);
  }

  get name(): string {
    return this.path.slice(this.path.lastIndexOf("/") + 1);
  }

  /** ".md", ".json", ".html" … or "" for files such as active-space. */
  get extension(): string {
    const dot = this.name.lastIndexOf(".");
    return dot > 0 ? this.name.slice(dot) : "";
  }

  get isHtml(): boolean {
    return this.extension === ".html";
  }
}
