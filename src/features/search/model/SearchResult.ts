import type { SharedDocument, Stage } from "@/core/domain";

export interface StageMatch {
  stage: Stage;
  documents: readonly string[];
}

/** Matches of one document search. */
export class SearchResult {
  constructor(
    readonly query: string,
    readonly stageMatches: readonly StageMatch[],
    readonly sharedMatches: readonly SharedDocument[],
  ) {}

  static empty(query = ""): SearchResult {
    return new SearchResult(query, [], []);
  }

  get isEmpty(): boolean {
    return this.stageMatches.length === 0 && this.sharedMatches.length === 0;
  }
}
