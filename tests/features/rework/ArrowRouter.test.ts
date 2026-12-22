import { describe, expect, it } from "vitest";
import { ArrowRouter } from "@/features/rework";

const router = new ArrowRouter({ gutter: 14, spacing: 12, loop: 9 });

describe("ArrowRouter", () => {
  it("routes through the gutter to each target", () => {
    const paths = router.route({ id: "3.5", x: 100, y: 400 }, [{ id: "2.3", x: 100, y: 200 }, { id: "2.9", x: 100, y: 260 }]);
    expect(paths).toEqual(["M100 400 H114 V200 H102", "M100 400 H126 V260 H102"]);
  });

  it("draws a small loop when the target is the source", () => {
    expect(router.route({ id: "3.5", x: 50, y: 100 }, [{ id: "3.5", x: 50, y: 100 }])).toEqual(["M50 91 H70 V109 H52"]);
  });

  it("skips targets without a position", () => {
    expect(router.route({ id: "a", x: 0, y: 0 }, [])).toEqual([]);
  });
});
