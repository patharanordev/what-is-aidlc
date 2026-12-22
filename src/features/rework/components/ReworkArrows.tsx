"use client";

import { useLayoutEffect, useState, type RefObject } from "react";
import type { ReworkCase } from "@/core/domain";
import { AnchorLocator, ArrowRouter, type Anchor } from "../model";
import styles from "./Rework.module.css";

const router = new ArrowRouter({ gutter: 14, spacing: 12, loop: 9 });

interface ReworkArrowsProps {
  boardRef: RefObject<HTMLDivElement | null>;
  rework: ReworkCase | null;
}

/** SVG overlay that draws the selected rework path; re-measures on resize. */
export function ReworkArrows({ boardRef, rework }: ReworkArrowsProps) {
  const [paths, setPaths] = useState<string[]>([]);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board || !rework) {
      setPaths([]);
      return;
    }
    const measure = () => {
      const locator = new AnchorLocator(board);
      const from = locator.locate(rework.fromStageId);
      const targets = rework.toStageIds.map((id) => locator.locate(id)).filter((a): a is Anchor => a !== null);
      setPaths(from ? router.route(from, targets) : []);
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(board);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [boardRef, rework]);

  if (paths.length === 0) return null;
  return (
    <svg className={styles.arrows} aria-hidden>
      <defs>
        <marker id="rework-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className={styles.arrowHead} />
        </marker>
      </defs>
      {paths.map((d) => (
        <path key={d} d={d} className={styles.path} markerEnd="url(#rework-arrow)" />
      ))}
    </svg>
  );
}
