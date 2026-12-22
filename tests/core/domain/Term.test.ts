import { describe, expect, it } from "vitest";
import { Term } from "@/core/domain";
import { l } from "../../support/l";

describe("Term", () => {
  it("relates to the stages it lists", () => {
    const term = new Term({ key: "bolt", title: l("Bolt"), summary: l("s"), paragraphs: [l("p")], stageIds: ["2.9"] });
    expect(term.relatesTo("2.9")).toBe(true);
    expect(term.relatesTo("2.8")).toBe(false);
    expect(term.showUnitKinds).toBe(false);
  });
});
