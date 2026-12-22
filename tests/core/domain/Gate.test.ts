import { describe, expect, it } from "vitest";
import { Gate, Profile } from "@/core/domain";
import { l } from "../../support/l";

const gate = new Gate({ afterPhase: 1, label: l("Gate 1"), closingStageId: "1.7" });
const withClosing = new Profile({ key: "a", command: "c", useWhen: l("u"), depth: "d", avoidWhen: l("-"), stageIds: ["1.7"] });
const without = new Profile({ key: "b", command: "c", useWhen: l("u"), depth: "d", avoidWhen: l("-"), stageIds: ["2.1"] });

describe("Gate", () => {
  it("is neutral when no profile is chosen", () => {
    expect(gate.statusFor(null)).toBe("neutral");
  });

  it("is active only when the profile runs the closing stage", () => {
    expect(gate.statusFor(withClosing)).toBe("active");
    expect(gate.statusFor(without)).toBe("skipped");
  });

  it("treats a gate without closing stage as informational", () => {
    const none = new Gate({ afterPhase: 0, label: l("none"), closingStageId: null });
    expect(none.isVerification).toBe(false);
    expect(none.statusFor(without)).toBe("neutral");
  });
});
