import { describe, expect, it } from "vitest";
import { ExplorerState } from "@/features/explorer";

describe("ExplorerState", () => {
  const initial = ExplorerState.initial();

  it("starts empty", () => {
    expect(initial.profileKey).toBeNull();
    expect(initial.roles.size).toBe(0);
    expect(initial.selection).toEqual({ kind: "none" });
    expect(initial.hasContext).toBe(false);
  });

  it("is immutable: every change returns a new state", () => {
    const next = initial.withProfile("bugfix");
    expect(next).not.toBe(initial);
    expect(initial.profileKey).toBeNull();
  });

  it("toggles the profile and clears the selection", () => {
    const picked = initial.select({ kind: "stage", id: "2.3" }).withProfile("bugfix");
    expect(picked.profileKey).toBe("bugfix");
    expect(picked.selection.kind).toBe("none");
    expect(picked.withProfile("bugfix").profileKey).toBeNull();
  });

  it("toggles roles independently", () => {
    const state = initial.toggleRole("PO").toggleRole("QA").toggleRole("PO");
    expect([...state.roles]).toEqual(["QA"]);
  });

  it("keeps the raw query but exposes a trimmed search term", () => {
    const state = initial.withQuery("  Runbook ");
    expect(state.query).toBe("  Runbook ");
    expect(state.searchTerm).toBe("Runbook");
    expect(state.hasContext).toBe(true);
  });

  it("toggles a selection off when chosen twice", () => {
    const once = initial.select({ kind: "term", key: "bolt" });
    expect(once.isSelected({ kind: "term", key: "bolt" })).toBe(true);
    expect(once.select({ kind: "term", key: "bolt" }).selection.kind).toBe("none");
  });

  it("dismisses the panel until the next interaction", () => {
    const dismissed = initial.select({ kind: "stage", id: "1.1" }).dismiss();
    expect(dismissed.selection.kind).toBe("none");
    expect(dismissed.panelOpen).toBe(false);
    expect(dismissed.toggleRole("PO").panelOpen).toBe(true);
  });
});

describe("ExplorerState samples", () => {
  const initial = ExplorerState.initial();

  it("opens a document sample and closes it when opened again", () => {
    const open = initial.openSample("requirements.md");
    expect(open.sample).toBe("requirements.md");
    expect(open.openSample("requirements.md").sample).toBeNull();
    expect(open.openSample("bolt-plan.md").sample).toBe("bolt-plan.md");
  });

  it("keeps the sample open while the selection changes", () => {
    const state = initial.openSample("requirements.md").select({ kind: "stage", id: "2.3" });
    expect(state.sample).toBe("requirements.md");
  });

  it("closes the sample on request and when the panel is dismissed", () => {
    const open = initial.openSample("requirements.md");
    expect(open.closeSample().sample).toBeNull();
    expect(open.dismiss().sample).toBeNull();
  });
});

describe("ExplorerState phases", () => {
  const initial = ExplorerState.initial();

  it("starts with every phase collapsed and toggles one at a time", () => {
    expect(initial.expanded.size).toBe(0);
    const open = initial.togglePhase(2);
    expect([...open.expanded]).toEqual([2]);
    expect(open.togglePhase(2).expanded.size).toBe(0);
    expect(initial.expanded.size).toBe(0);
  });

  it("expands and collapses all phases", () => {
    const all = initial.expandAll([0, 1, 2]);
    expect([...all.expanded].sort()).toEqual([0, 1, 2]);
    expect(all.collapseAll().expanded.size).toBe(0);
  });

  it("reveals the phase of a selected stage and any phases passed in", () => {
    expect([...initial.select({ kind: "stage", id: "3.5" }).expanded]).toEqual([3]);
    const rework = initial.select({ kind: "rework", key: "scope" }, [2, 1]);
    expect([...rework.expanded].sort()).toEqual([1, 2]);
  });

  it("keeps phases open when the selection is cleared, the profile changes or the panel closes", () => {
    const open = initial.select({ kind: "stage", id: "2.3" });
    expect(open.select({ kind: "stage", id: "2.3" }).expanded.has(2)).toBe(true);
    expect(open.withProfile("bugfix").expanded.has(2)).toBe(true);
    expect(open.dismiss().expanded.has(2)).toBe(true);
  });
});
