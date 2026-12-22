import { describe, expect, it } from "vitest";
import { LocalePreference } from "@/shared/i18n";

/** In-memory stand-in for window.localStorage. */
function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    data,
  };
}

describe("LocalePreference", () => {
  it("prefers the stored choice", () => {
    const pref = new LocalePreference(memoryStorage({ "aidlc.locale": "th" }), ["en-US"]);
    expect(pref.resolve()).toBe("th");
  });

  it("falls back to the browser language, then English", () => {
    expect(new LocalePreference(memoryStorage(), ["th-TH", "en"]).resolve()).toBe("th");
    expect(new LocalePreference(memoryStorage(), ["fr-FR"]).resolve()).toBe("en");
  });

  it("ignores an invalid stored value", () => {
    expect(new LocalePreference(memoryStorage({ "aidlc.locale": "xx" }), ["en"]).resolve()).toBe("en");
  });

  it("saves the choice", () => {
    const storage = memoryStorage();
    new LocalePreference(storage, []).save("th");
    expect(storage.data.get("aidlc.locale")).toBe("th");
  });

  it("survives a storage that throws", () => {
    const broken = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
    const pref = new LocalePreference(broken, ["th"]);
    expect(pref.resolve()).toBe("th");
    expect(() => pref.save("en")).not.toThrow();
  });

  it("works with no storage at all", () => {
    expect(new LocalePreference(null, []).resolve()).toBe("en");
  });
});
