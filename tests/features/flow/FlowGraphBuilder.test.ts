import { describe, expect, it } from "vitest";
import { CatalogFactory } from "@/core/catalog";
import { ExplorerState } from "@/features/explorer";
import { FlowGraphBuilder, HorizontalLayout } from "@/features/flow";
import { catalogFixture } from "../../fixtures/catalogFixture";

const catalog = CatalogFactory.create({
  ...catalogFixture,
  gates: [...catalogFixture.gates, { afterPhase: 2, label: { en: "Gate 2", th: "Gate 2" }, closingStageId: "2.10" }],
});
const builder = new FlowGraphBuilder(catalog, new HorizontalLayout());
const base = ExplorerState.initial();
const node = (graph: ReturnType<typeof builder.build>, id: string) => graph.nodes.find((n) => n.id === id)!;

describe("FlowGraphBuilder", () => {
  it("shows only verification gates in the main flow", () => {
    const ids = builder.build(base).nodes.map((n) => n.id);
    expect(ids).toEqual(["phase-0", "phase-1", "gate-1", "phase-2", "gate-2"]);
  });

  it("summarises each phase: stage count, open state and highlighted stages", () => {
    const graph = builder.build(base.toggleRole("QA").togglePhase(2));
    const phase2 = node(graph, "phase-2");
    expect(phase2.phase).toMatchObject({ stageCount: 2, expanded: true, matches: 1, running: null });
    expect(node(graph, "phase-1").phase).toMatchObject({ expanded: false, matches: 0 });
  });

  it("counts the stages a chosen profile runs", () => {
    const phase1 = node(builder.build(base.withProfile("lite")), "phase-1").phase!;
    expect(phase1.running).toBe(0);
    expect(phase1.dimmed).toBe(true);
  });

  it("gives stage nodes their highlight and the gates their status", () => {
    const graph = builder.build(base.select({ kind: "stage", id: "2.1" }));
    expect(node(graph, "stage-2.1").highlight).toMatchObject({ selected: true });
    const lite = builder.build(base.withProfile("lite").togglePhase(2));
    expect(node(lite, "stage-2.10").highlight).toMatchObject({ dimmed: true });
    expect(node(lite, "gate-1").gateStatus).toBe("skipped");
  });

  it("draws a rework edge from where the problem shows up to each stage it goes back to", () => {
    const graph = builder.build(base.select({ kind: "rework", key: "scope" }, [1, 2]));
    const rework = graph.edges.filter((e) => e.kind === "rework").map((e) => `${e.source}>${e.target}`);
    expect(rework).toEqual(["stage-2.10>stage-2.1", "stage-2.10>stage-1.1"]);
  });

  it("draws no rework edge for a case fixed in the same stage", () => {
    const graph = builder.build(base.select({ kind: "rework", key: "retry" }, [2]));
    expect(graph.edges.filter((e) => e.kind === "rework")).toEqual([]);
  });
});
