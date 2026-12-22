import { describe, expect, it } from "vitest";
import { CatalogFactory } from "@/core/catalog";
import { DocumentSearch } from "@/features/search";
import { catalogFixture } from "../../fixtures/catalogFixture";

const search = new DocumentSearch(CatalogFactory.create(catalogFixture));

describe("DocumentSearch", () => {
  it("finds documents per stage, case-insensitively, in stage order", () => {
    const result = search.search("REQUIREMENTS");
    expect(result.stageMatches.map((m) => [m.stage.id, m.documents])).toEqual([
      ["2.1", ["requirements.md", "Requirements-Notes.md"]],
    ]);
  });

  it("also searches shared documents", () => {
    expect(search.search("audit").sharedMatches.map((d) => d.path)).toEqual(["audit/<host>.md"]);
  });

  it("returns an empty result for a blank query", () => {
    const result = search.search("  ");
    expect(result.isEmpty).toBe(true);
    expect(result.stageMatches).toEqual([]);
  });
});
