import { describe, expect, it } from "vitest";
import { Profile } from "@/core/domain";

const profile = new Profile({ key: "bugfix", command: "/aidlc bugfix", useWhen: "u", depth: "Minimal", avoidWhen: "—", stageIds: ["2.1", "3.5"] });

describe("Profile", () => {
  it("runs its own stages and always runs initialization", () => {
    expect(profile.runs("3.5")).toBe(true);
    expect(profile.runs("0.2")).toBe(true);
    expect(profile.runs("1.1")).toBe(false);
  });

  it("reports the stage count without phase 0", () => {
    expect(profile.stageCount).toBe(2);
  });

  it("rejects duplicate stage ids", () => {
    expect(() => new Profile({ key: "x", command: "c", useWhen: "u", depth: "d", avoidWhen: "a", stageIds: ["1.1", "1.1"] })).toThrow(/duplicate/i);
  });
});
