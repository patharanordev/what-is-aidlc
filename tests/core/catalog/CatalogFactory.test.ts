import { describe, expect, it } from "vitest";
import { CatalogFactory, CatalogValidationError } from "@/core/catalog";
import { catalogFixture } from "../../fixtures/catalogFixture";

describe("CatalogFactory", () => {
  it("builds a catalog from valid data", () => {
    const catalog = CatalogFactory.create(catalogFixture);
    expect(catalog.stages.map((s) => s.id)).toEqual(["0.1", "1.1", "1.2", "2.1", "2.10"]);
  });

  it("lists every broken reference in one error", () => {
    const broken = {
      ...catalogFixture,
      profiles: [{ ...catalogFixture.profiles[0]!, stageIds: ["9.9"] }],
      reworkCases: [{ ...catalogFixture.reworkCases[0]!, toStageIds: ["7.7"] }],
      stages: [...catalogFixture.stages, { ...catalogFixture.stages[1]!, roles: ["Ghost"] }],
    };
    try {
      CatalogFactory.create(broken);
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(CatalogValidationError);
      const issues = (error as CatalogValidationError).issues.join("\n");
      expect(issues).toMatch(/9\.9/);
      expect(issues).toMatch(/7\.7/);
      expect(issues).toMatch(/Ghost/);
      expect(issues).toMatch(/duplicate stage id 1\.1/i);
    }
  });

  it("rejects stages whose phase does not exist", () => {
    const data = { ...catalogFixture, phases: catalogFixture.phases.slice(0, 2) };
    expect(() => CatalogFactory.create(data)).toThrow(CatalogValidationError);
  });

  it("rejects samples for documents no stage or shared file names", () => {
    const sample = { documents: ["ghost.md"], files: [{ path: "x/ghost.md", content: "x", fidelity: "named" as const, note: { en: "n", th: "n" } }] };
    expect(() => CatalogFactory.create({ ...catalogFixture, samples: [sample] })).toThrow(/ghost\.md/);
  });

  it("rejects two samples for the same document", () => {
    const twice = [...catalogFixture.samples, ...catalogFixture.samples];
    expect(() => CatalogFactory.create({ ...catalogFixture, samples: twice })).toThrow(/more than one sample/);
  });
});
