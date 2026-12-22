import { describe, expect, it } from "vitest";
import { SampleHighlighter } from "@/features/samples";

const tones = (line: { text: string; tone: string }[]) => line.map((s) => `${s.tone}:${s.text}`);

describe("SampleHighlighter", () => {
  const md = new SampleHighlighter(".md");

  it("marks markdown headings and answers as whole lines", () => {
    const [heading, answer] = md.lines("## Q1. [Developer] Pick one\n[Answer]: B");
    expect(tones(heading!)).toEqual(["heading:## Q1. [Developer] Pick one"]);
    expect(tones(answer!)).toEqual(["answer:[Answer]: B"]);
  });

  it("marks bold keys, checkboxes, source tags and comments inside a line", () => {
    const [line] = md.lines("- [x] intent-capture - EXECUTE");
    expect(tones(line!)).toEqual(["answer:- [x]", "plain: intent-capture - EXECUTE"]);
    const [bold] = md.lines("- **Scope**: feature [Q1] <!-- cid:1 -->");
    expect(tones(bold!)).toEqual(["plain:- ", "key:**Scope**", "plain:: feature ", "tag:[Q1]", "plain: ", "comment:<!-- cid:1 -->"]);
  });

  it("marks JSON keys and leaves values plain", () => {
    const [line] = new SampleHighlighter(".json").lines('  "unit": "stock-service",');
    expect(tones(line!)).toEqual(["plain:  ", 'key:"unit"', 'plain:: "stock-service",']);
  });

  it("keeps other files as plain text, one segment per line", () => {
    const lines = new SampleHighlighter("").lines("default\n");
    expect(lines.map(tones)).toEqual([["plain:default"], []]);
  });
});
