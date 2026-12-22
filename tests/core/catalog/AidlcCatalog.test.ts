import { describe, expect, it } from "vitest";
import { CatalogFactory } from "@/core/catalog";
import { catalogFixture } from "../../fixtures/catalogFixture";

const catalog = CatalogFactory.create(catalogFixture);

describe("AidlcCatalog", () => {
  it("looks up stages and fails loudly on unknown ids", () => {
    expect(catalog.stage("2.1").name).toBe("Requirements");
    expect(catalog.findStage("9.9")).toBeUndefined();
    expect(() => catalog.stage("9.9")).toThrow(/unknown stage/i);
  });

  it("groups stages by phase in order", () => {
    expect(catalog.stagesOf(2).map((s) => s.id)).toEqual(["2.1", "2.10"]);
  });

  it("finds the gate that follows a phase", () => {
    expect(catalog.gateAfter(1)?.label.in("en")).toBe("Gate 1");
    expect(catalog.gateAfter(2)).toBeUndefined();
  });

  it("answers which profiles run a stage", () => {
    expect(catalog.profilesRunning("2.1").map((p) => p.key)).toEqual(["full", "lite"]);
    expect(catalog.profilesRunning("0.1").map((p) => p.key)).toEqual(["full", "lite"]);
  });

  it("finds related rework cases and terms", () => {
    expect(catalog.reworkCasesTouching("1.1").map((r) => r.key)).toEqual(["scope"]);
    expect(catalog.termsFor("2.10").map((t) => t.key)).toEqual(["unit"]);
  });

  it("lists stages a set of roles takes part in, within a profile", () => {
    const lite = catalog.profile("lite");
    expect(catalog.stagesInvolving(new Set(["Dev"]), null).map((s) => s.id)).toEqual(["2.1", "2.10"]);
    expect(catalog.stagesInvolving(new Set(["Dev"]), lite).map((s) => s.id)).toEqual(["2.1"]);
  });

  it("finds the sample that explains a document name", () => {
    expect(catalog.findSample("requirements.md")?.files[0]?.name).toBe("requirements.md");
    expect(catalog.findSample("audit/<host>.md")?.files).toHaveLength(1);
    expect(catalog.findSample("unit-of-work.md")).toBeUndefined();
  });
});
