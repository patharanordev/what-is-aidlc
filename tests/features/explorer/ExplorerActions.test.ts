import { describe, expect, it } from "vitest";
import { ExplorerActions, ExplorerState } from "@/features/explorer/model";

/** Minimal store standing in for React's setState. */
function store() {
  let state = ExplorerState.initial();
  const actions = new ExplorerActions((update) => (state = update(state)));
  return { actions, get: () => state };
}

describe("ExplorerActions", () => {
  it("applies transitions through the updater", () => {
    const { actions, get } = store();
    actions.chooseProfile("bugfix");
    actions.toggleRole("PO");
    actions.selectStage("2.3");
    expect(get().profileKey).toBe("bugfix");
    expect([...get().roles]).toEqual(["PO"]);
    expect(get().selection).toEqual({ kind: "stage", id: "2.3" });
  });

  it("keeps callbacks bound so they can be passed around", () => {
    const { actions, get } = store();
    const { selectTerm, dismiss } = actions;
    selectTerm("bolt");
    expect(get().selection).toEqual({ kind: "term", key: "bolt" });
    dismiss();
    expect(get().panelOpen).toBe(false);
  });
});
