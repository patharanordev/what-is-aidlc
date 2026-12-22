// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { useRef } from "react";
import { useHeaderHeight } from "@/features/explorer/hooks/useHeaderHeight";

function Header() {
  const ref = useRef<HTMLElement>(null);
  useHeaderHeight(ref);
  return <header ref={ref}>title</header>;
}

describe("useHeaderHeight", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.style.removeProperty("--header-height");
  });

  it("publishes the header's real height as --header-height and updates it on resize", () => {
    let notify = () => {};
    vi.stubGlobal("ResizeObserver", class {
      constructor(callback: () => void) { notify = callback; }
      observe() {}
      disconnect() {}
    });
    const spy = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ height: 262 } as DOMRect);
    render(<Header />);
    expect(document.documentElement.style.getPropertyValue("--header-height")).toBe("262px");
    spy.mockReturnValue({ height: 190 } as DOMRect);
    notify();
    expect(document.documentElement.style.getPropertyValue("--header-height")).toBe("190px");
    spy.mockRestore();
  });

  it("keeps the CSS fallback when ResizeObserver is missing", () => {
    vi.stubGlobal("ResizeObserver", undefined);
    render(<Header />);
    expect(document.documentElement.style.getPropertyValue("--header-height")).toBe("");
  });
});
