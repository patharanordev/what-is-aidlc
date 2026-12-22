import { describe, expect, it } from "vitest";
import { LocalizedText, isLocale } from "@/core/i18n";

describe("LocalizedText", () => {
  it("returns the text for the requested locale", () => {
    const text = new LocalizedText({ en: "All profiles", th: "ทุก profile" });
    expect(text.in("en")).toBe("All profiles");
    expect(text.in("th")).toBe("ทุก profile");
  });

  it("falls back to English when a translation is blank", () => {
    expect(new LocalizedText({ en: "Stage owner", th: " " }).in("th")).toBe("Stage owner");
  });

  it("requires English text", () => {
    expect(() => new LocalizedText({ en: "", th: "x" })).toThrow(/english/i);
  });

  it("builds the same text for every locale", () => {
    expect(LocalizedText.same("—").in("th")).toBe("—");
  });

  it("recognises supported locales", () => {
    expect(isLocale("th")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });
});
