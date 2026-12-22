import { describe, expect, it } from "vitest";
import { SampleFile } from "@/core/domain";
import { l } from "../../support/l";

const file = (path: string, fidelity = "documented") =>
  new SampleFile({ path, content: "# Title\n", fidelity: fidelity as never, note: l("note") });

describe("SampleFile", () => {
  it("exposes its file name and extension", () => {
    const f = file("aidlc/spaces/default/intents/x/aidlc-state.md");
    expect(f.name).toBe("aidlc-state.md");
    expect(f.extension).toBe(".md");
    expect(f.isHtml).toBe(false);
  });

  it("treats files without a dot as having no extension", () => {
    expect(file("aidlc/active-space").extension).toBe("");
  });

  it("recognises HTML files", () => {
    expect(file("x/mockups-preview.html").isHtml).toBe(true);
  });

  it("rejects an empty path or an unknown fidelity", () => {
    expect(() => file(" ")).toThrow(/path/i);
    expect(() => file("a.md", "maybe")).toThrow(/fidelity/i);
  });
});
