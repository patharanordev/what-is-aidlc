import { describe, expect, it } from "vitest";
import { ReworkCase } from "@/core/domain";
import { l } from "../../support/l";

const rework = new ReworkCase({ key: "scope", title: l("t"), fromStageId: "3.5", toStageIds: ["2.3", "3.5"], effect: l("e"), decider: l("d") });

describe("ReworkCase", () => {
  it("knows the stages it touches", () => {
    expect(rework.touches("3.5")).toBe(true);
    expect(rework.touches("2.3")).toBe(true);
    expect(rework.touches("1.1")).toBe(false);
  });

  it("detects a self loop per target", () => {
    expect(rework.isSelfLoop("3.5")).toBe(true);
    expect(rework.isSelfLoop("2.3")).toBe(false);
  });

  it("requires at least one target", () => {
    expect(() => new ReworkCase({ key: "k", title: l("t"), fromStageId: "1.1", toStageIds: [], effect: l("e"), decider: l("d") })).toThrow(/target/i);
  });
});
