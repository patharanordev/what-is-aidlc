import { describe, expect, it } from "vitest";
import { HorizontalLayout, VerticalLayout, type FlowOutline, type LayoutNode } from "@/features/flow";

/** Three phases, verification gates after phases 1 and 2 only. */
const outline: FlowOutline = {
  phases: [
    { id: 0, stageIds: ["0.1", "0.2"] },
    { id: 1, stageIds: ["1.1", "1.2", "1.3", "1.4", "1.5"] },
    { id: 2, stageIds: ["2.1", "2.2", "2.3"] },
  ],
  gateAfter: [1, 2],
};
const byId = (nodes: readonly LayoutNode[]) => new Map(nodes.map((n) => [n.id, n]));
const right = (n: LayoutNode) => n.x + n.width;
const bottom = (n: LayoutNode) => n.y + n.height;

describe("HorizontalLayout", () => {
  const layout = new HorizontalLayout();

  it("lines up phases and gates left to right when everything is collapsed", () => {
    const result = layout.layout(outline, new Set());
    expect(result.nodes.map((n) => n.id)).toEqual(["phase-0", "phase-1", "gate-1", "phase-2", "gate-2"]);
    const xs = result.nodes.map((n) => n.x);
    expect(xs).toEqual([...xs].sort((a, b) => a - b));
    expect(result.edges.map((e) => `${e.source}>${e.target}`)).toEqual([
      "phase-0>phase-1",
      "phase-1>gate-1",
      "gate-1>phase-2",
      "phase-2>gate-2",
    ]);
  });

  it("opens a phase as a group under its node, with its stages inside", () => {
    const result = layout.layout(outline, new Set([1]));
    const nodes = byId(result.nodes);
    const phase = nodes.get("phase-1")!;
    const group = nodes.get("group-1")!;
    expect(group.y).toBeGreaterThan(bottom(phase));
    const stages = result.nodes.filter((n) => n.parentId === "group-1");
    expect(stages.map((s) => s.stageId)).toEqual(["1.1", "1.2", "1.3", "1.4", "1.5"]);
    for (const s of stages) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(right(s)).toBeLessThanOrEqual(group.width);
      expect(bottom(s)).toBeLessThanOrEqual(group.height);
    }
    expect(result.edges).toContainEqual(expect.objectContaining({ source: "phase-1", target: "group-1", kind: "detail" }));
  });

  it("keeps neighbouring groups from overlapping", () => {
    const nodes = byId(layout.layout(outline, new Set([0, 1, 2])).nodes);
    expect(nodes.get("group-1")!.x).toBeGreaterThanOrEqual(right(nodes.get("group-0")!));
    expect(nodes.get("group-2")!.x).toBeGreaterThanOrEqual(right(nodes.get("group-1")!));
  });

  it("reports bounds that contain every top-level node", () => {
    const result = layout.layout(outline, new Set([1]));
    for (const n of result.nodes.filter((n) => !n.parentId)) {
      expect(right(n)).toBeLessThanOrEqual(result.width);
      expect(bottom(n)).toBeLessThanOrEqual(result.height);
    }
  });
});

describe("VerticalLayout", () => {
  const layout = new VerticalLayout();

  it("stacks phases and gates top to bottom", () => {
    const ys = layout.layout(outline, new Set()).nodes.map((n) => n.y);
    expect(ys).toEqual([...ys].sort((a, b) => a - b));
  });

  it("inserts an open phase's group right after it and pushes the rest down", () => {
    const result = layout.layout(outline, new Set([1]));
    const nodes = byId(result.nodes);
    const group = nodes.get("group-1")!;
    expect(group.y).toBeGreaterThan(bottom(nodes.get("phase-1")!));
    expect(nodes.get("gate-1")!.y).toBeGreaterThan(bottom(group));
    const chain = result.edges.map((e) => `${e.source}>${e.target}`);
    expect(chain).toContain("phase-1>group-1");
    expect(chain).toContain("group-1>gate-1");
    expect(chain).not.toContain("phase-1>gate-1");
  });

  it("fits two stage columns inside a narrow group", () => {
    const result = layout.layout(outline, new Set([1]));
    const columns = new Set(result.nodes.filter((n) => n.parentId === "group-1").map((n) => n.x));
    expect(columns.size).toBe(2);
  });
});
