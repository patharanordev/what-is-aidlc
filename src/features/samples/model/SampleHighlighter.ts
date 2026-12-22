/** Tints sample file text by type (Markdown, JSON) as plain segments, never HTML. */

/** Colour role of a piece of sample text. */
export type Tone = "plain" | "heading" | "key" | "tag" | "comment" | "answer";

export interface Segment {
  text: string;
  tone: Tone;
}

/** Inline patterns per file type; each named group is a tone. */
const INLINE: Readonly<Record<string, RegExp>> = {
  ".md": /(?<answer>^\s*- \[[ x\-?RS]\])|(?<key>\*\*[^*]+\*\*)|(?<tag>\[(?:desc|scope|Q\d+|intent-statement)\])|(?<comment><!--.*?-->)/g,
  ".json": /(?<key>"[^"]*")(?=\s*:)/g,
};

/** Whole-line patterns for Markdown: headings, answers and separators. */
const MD_LINES: readonly [RegExp, Tone][] = [
  [/^#{1,6} /, "heading"],
  [/^\[Answer\]:/, "answer"],
  [/^---$/, "comment"],
];

/** Splits sample text into tinted segments, line by line, without producing HTML. */
export class SampleHighlighter {
  constructor(private readonly extension: string) {}

  lines(content: string): Segment[][] {
    return content.split("\n").map((line) => this.line(line));
  }

  private line(line: string): Segment[] {
    if (line === "") return [];
    if (this.extension === ".md") {
      const whole = MD_LINES.find(([pattern]) => pattern.test(line));
      if (whole) return [{ text: line, tone: whole[1] }];
    }
    const pattern = INLINE[this.extension];
    return pattern ? SampleHighlighter.split(line, pattern) : [{ text: line, tone: "plain" }];
  }

  private static split(line: string, pattern: RegExp): Segment[] {
    const segments: Segment[] = [];
    let last = 0;
    for (const match of line.matchAll(pattern)) {
      const [tone, text] = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined) ?? [];
      if (!tone || text === undefined || match.index === undefined) continue;
      if (match.index > last) segments.push({ text: line.slice(last, match.index), tone: "plain" });
      segments.push({ text, tone: tone as Tone });
      last = match.index + text.length;
    }
    if (last < line.length) segments.push({ text: line.slice(last), tone: "plain" });
    return segments;
  }
}
