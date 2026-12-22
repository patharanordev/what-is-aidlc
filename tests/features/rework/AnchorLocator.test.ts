// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { AnchorLocator } from "@/features/rework";

const rect = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height, right: left + width, bottom: top + height, x: left, y: top, toJSON: () => ({}) }) as DOMRect;

function board(): HTMLElement {
  document.body.innerHTML = `<div id="board"><section data-phase="2"><button data-stage-id="2.3"></button></section></div>`;
  const root = document.getElementById("board")!;
  root.getBoundingClientRect = () => rect(10, 20, 800, 900);
  root.querySelector("section")!.getBoundingClientRect = () => rect(10, 100, 700, 300);
  root.querySelector("button")!.getBoundingClientRect = () => rect(30, 150, 160, 40);
  return root;
}

describe("AnchorLocator", () => {
  it("anchors a stage at its phase's right edge, at the card's vertical middle", () => {
    expect(new AnchorLocator(board()).locate("2.3")).toEqual({ id: "2.3", x: 700, y: 150 });
  });

  it("returns null for a stage that is not rendered", () => {
    expect(new AnchorLocator(board()).locate("9.9")).toBeNull();
  });
});
