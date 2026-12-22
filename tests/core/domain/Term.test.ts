import { describe, expect, it } from "vitest";
import { Term } from "@/core/domain";

describe("Term", () => {
  it("relates to the stages it lists", () => {
    const term = new Term({ key: "bolt", title: "Bolt", summary: "s", paragraphs: ["p"], stageIds: ["2.9"] });
    expect(term.relatesTo("2.9")).toBe(true);
    expect(term.relatesTo("2.8")).toBe(false);
    expect(term.showUnitKinds).toBe(false);
  });
});
