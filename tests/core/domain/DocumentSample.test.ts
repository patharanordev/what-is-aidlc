import { describe, expect, it } from "vitest";
import { DocumentSample } from "@/core/domain";
import { l } from "../../support/l";

const fileProps = { path: "x/requirements.md", content: "# Requirements\n", fidelity: "named" as const, note: l("n") };

describe("DocumentSample", () => {
  it("explains the document names it was made for", () => {
    const sample = new DocumentSample({ documents: ["requirements.md"], files: [fileProps] });
    expect(sample.explains("requirements.md")).toBe(true);
    expect(sample.explains("stories.md")).toBe(false);
    expect(sample.files[0]?.name).toBe("requirements.md");
  });

  it("needs at least one document and one file", () => {
    expect(() => new DocumentSample({ documents: [], files: [fileProps] })).toThrow(/document/i);
    expect(() => new DocumentSample({ documents: ["a.md"], files: [] })).toThrow(/file/i);
  });
});
