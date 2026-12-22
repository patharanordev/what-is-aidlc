import { describe, expect, it } from "vitest";
import { defaultCatalog } from "@/core/catalog";

/** Guards the real content against regressions (counts come from the AI-DLC v2 docs). */
describe("defaultCatalog", () => {
  it("has 5 phases and 33 stages", () => {
    expect(defaultCatalog.phases).toHaveLength(5);
    expect(defaultCatalog.stages).toHaveLength(33);
  });

  it("has the 11 workflow profiles with the documented stage counts", () => {
    const counts = Object.fromEntries(defaultCatalog.profiles.map((p) => [p.key, p.stageCount]));
    expect(counts).toEqual({
      feature: 30, enterprise: 30, mvp: 20, classic: 15, workshop: 23, infra: 12,
      express: 7, refactor: 7, "security-patch": 7, bugfix: 6, poc: 5,
    });
  });

  it("has three verification gates closed by 1.7, 2.9 and 3.7", () => {
    const closing = defaultCatalog.gates.filter((g) => g.isVerification).map((g) => g.closingStageId);
    expect(closing).toEqual(["1.7", "2.9", "3.7"]);
  });

  it("has a sample for the state file, the audit trail and every sample file has content", () => {
    expect(defaultCatalog.findSample("aidlc-state.md")).toBeDefined();
    expect(defaultCatalog.findSample("audit/<host>-<clone>.md")).toBeDefined();
    for (const sample of defaultCatalog.samples) {
      for (const file of sample.files) expect(file.content.trim(), file.path).not.toBe("");
    }
  });
});
