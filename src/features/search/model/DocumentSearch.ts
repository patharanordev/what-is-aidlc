import type { AidlcCatalog } from "@/core/catalog";
import { SearchResult, type StageMatch } from "./SearchResult";

/** Finds which stages (and shared files) produce a document, by name substring. */
export class DocumentSearch {
  constructor(private readonly catalog: AidlcCatalog) {}

  search(query: string): SearchResult {
    const term = query.trim();
    if (!term) return SearchResult.empty(term);

    const stageMatches: StageMatch[] = [];
    for (const stage of this.catalog.stages) {
      const documents = stage.matchingDocuments(term);
      if (documents.length > 0) stageMatches.push({ stage, documents });
    }
    const sharedMatches = this.catalog.sharedDocuments.filter((d) => d.matches(term));
    return new SearchResult(term, stageMatches, sharedMatches);
  }
}
