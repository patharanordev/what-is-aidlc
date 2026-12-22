import { describe, expect, it } from "vitest";
import { LocalizedText } from "@/core/i18n";
import { Translator } from "@/shared/i18n";

describe("Translator", () => {
  it("serves the messages and content text of its locale", () => {
    const translator = new Translator("th");
    expect(translator.messages.details.close).toBe("ปิด");
    expect(translator.text(new LocalizedText({ en: "All profiles", th: "ทุก profile" }))).toBe("ทุก profile");
  });

  it("keeps text bound when passed as a callback", () => {
    const { text } = new Translator("en");
    expect(text(LocalizedText.same("—"))).toBe("—");
  });
});
