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
