import { describe, expect, it } from "vitest";
import { MESSAGES } from "@/shared/i18n";

/** Flattens messages to "path → value" so locales can be compared key by key. */
function flatten(value: unknown, prefix = ""): Map<string, unknown> {
  const out = new Map<string, unknown>();
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      for (const [k, v] of flatten(child, prefix ? `${prefix}.${key}` : key)) out.set(k, v);
    }
  } else {
    out.set(prefix, value);
  }
  return out;
}

describe("UI messages", () => {
  const en = flatten(MESSAGES.en);
  const th = flatten(MESSAGES.th);

  it("Thai has exactly the English keys", () => {
    expect([...th.keys()].sort()).toEqual([...en.keys()].sort());
  });

  it("has no empty strings and matching function arities", () => {
    for (const [key, value] of en) {
      const other = th.get(key);
      if (typeof value === "function") {
        expect(typeof other, key).toBe("function");
        expect((other as (...a: unknown[]) => unknown).length, key).toBe(value.length);
      } else {
        expect(String(value).trim(), key).not.toBe("");
        expect(String(other).trim(), key).not.toBe("");
      }
    }
  });
});
