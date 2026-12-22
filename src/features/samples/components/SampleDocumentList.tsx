import { DocumentList } from "@/shared/ui";
import { DocumentName } from "./DocumentName";

/** Document list whose names open their samples. */
export function SampleDocumentList({ documents }: { documents: readonly string[] }) {
  return <DocumentList documents={documents} renderItem={(doc) => <DocumentName name={doc} />} />;
}
