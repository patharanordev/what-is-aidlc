import { describe, expect, it } from "vitest";
import { CatalogFactory } from "@/core/catalog";
import { ExplorerState } from "@/features/explorer";
import { StageHighlighter } from "@/features/flow";
import { catalogFixture } from "../../fixtures/catalogFixture";

const catalog = CatalogFactory.create(catalogFixture);
const highlighter = new StageHighlighter(catalog);
const base = ExplorerState.initial();

describe("StageHighlighter", () => {
  it("dims stages the chosen profile skips, never phase 0", () => {
    const lite = base.withProfile("lite");
    expect(highlighter.highlightOf(catalog.stage("1.1"), lite).dimmed).toBe(true);
    expect(highlighter.highlightOf(catalog.stage("2.1"), lite).dimmed).toBe(false);
    expect(highlighter.highlightOf(catalog.stage("0.1"), lite).dimmed).toBe(false);
  });

  it("selects the chosen stage and the stages of a chosen term", () => {
    expect(highlighter.highlightOf(catalog.stage("2.1"), base.select({ kind: "stage", id: "2.1" })).selected).toBe(true);
    expect(highlighter.highlightOf(catalog.stage("2.10"), base.select({ kind: "term", key: "unit" })).selected).toBe(true);
  });

  it("marks role and document matches", () => {
    const state = base.toggleRole("QA").withQuery("notes");
    const hit = highlighter.highlightOf(catalog.stage("2.1"), state);
    expect(hit.roleMatch).toBe(true);
    expect(hit.documentMatch).toBe(true);
    expect(highlighter.highlightOf(catalog.stage("1.1"), state).roleMatch).toBe(false);
  });

  it("labels rework endpoints, including self loops", () => {
    const scope = base.select({ kind: "rework", key: "scope" });
    expect(highlighter.highlightOf(catalog.stage("2.10"), scope).rework).toBe("from");
    expect(highlighter.highlightOf(catalog.stage("1.1"), scope).rework).toBe("to");
    const retry = base.select({ kind: "rework", key: "retry" });
    expect(highlighter.highlightOf(catalog.stage("2.1"), retry).rework).toBe("self");
  });

  it("reports gate status for the chosen profile", () => {
    const gate = catalog.gateAfter(1)!;
    expect(highlighter.gateStatus(gate, base)).toBe("neutral");
    expect(highlighter.gateStatus(gate, base.withProfile("full"))).toBe("active");
    expect(highlighter.gateStatus(gate, base.withProfile("lite"))).toBe("skipped");
  });
});
