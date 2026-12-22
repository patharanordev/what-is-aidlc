import { SampleFile, type SampleFileProps } from "./SampleFile";

export interface DocumentSampleProps {
  /** Document names exactly as stages and shared files list them. */
  documents: readonly string[];
  /** The first file is shown first; the rest are related files. */
  files: readonly SampleFileProps[];
}

/** Example files shown when someone clicks a document name. */
export class DocumentSample {
  readonly documents: readonly string[];
  readonly files: readonly SampleFile[];

  constructor(props: DocumentSampleProps) {
    if (props.documents.length === 0) throw new RangeError("Sample must explain at least one document");
    if (props.files.length === 0) throw new RangeError(`Sample for ${props.documents[0]} needs at least one file`);
    this.documents = props.documents;
    this.files = props.files.map((f) => new SampleFile(f));
  }

  explains(documentName: string): boolean {
    return this.documents.includes(documentName);
  }
}
