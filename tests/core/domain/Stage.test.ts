import { describe, expect, it } from "vitest";
import { Stage } from "@/core/domain";
import { l } from "../../support/l";

const make = (id: string, documents = ["requirements.md", "Story-Map.md"]) =>
  new Stage({ id, name: "N", condition: l("c"), documents, lead: "l", support: "s", humanDuty: l("h"), roles: ["PO"] });

describe("Stage", () => {
  it("derives its phase from the id", () => {
    expect(make("2.7").phaseId).toBe(2);
  });

  it("flags initialization stages", () => {
    expect(make("0.1").isInitialization).toBe(true);
    expect(make("1.1").isInitialization).toBe(false);
  });

  it("matches documents case-insensitively and ignores blank queries", () => {
    const stage = make("2.4");
    expect(stage.matchingDocuments("story")).toEqual(["Story-Map.md"]);
    expect(stage.matchingDocuments("   ")).toEqual([]);
  });

  it("knows which roles it involves", () => {
    expect(make("1.1").involvesAny(new Set(["PO"]))).toBe(true);
    expect(make("1.1").involvesAny(new Set(["QA"]))).toBe(false);
    expect(make("1.1").involvesAny(new Set())).toBe(false);
  });

  it("orders ids numerically, not lexically", () => {
    const ids = [make("2.10"), make("2.9"), make("1.7")].sort(Stage.compare).map((s) => s.id);
    expect(ids).toEqual(["1.7", "2.9", "2.10"]);
  });

  it("rejects malformed ids", () => {
    expect(() => make("x")).toThrow(/stage id/i);
    expect(() => make("5.1")).toThrow(/phase/i);
  });

  it("reads the phase from a stage id without building a stage", () => {
    expect(Stage.phaseOf("2.10")).toBe(2);
    expect(() => Stage.phaseOf("7.1")).toThrow(/phase/i);
  });
});
