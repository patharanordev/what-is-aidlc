"use client";

import { useEffect, type RefObject } from "react";

/**
 * Publishes the sticky header's real height as --header-height, so the panel and the sample
 * column stick just below it even when the filter chips wrap onto more rows.
 */
export function useHeaderHeight(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const header = ref.current;
    if (!header || typeof ResizeObserver === "undefined") return; // keep the CSS fallback
    const root = document.documentElement;
    const publish = () => root.style.setProperty("--header-height", `${Math.ceil(header.getBoundingClientRect().height)}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(header);
    return () => observer.disconnect();
  }, [ref]);
}
