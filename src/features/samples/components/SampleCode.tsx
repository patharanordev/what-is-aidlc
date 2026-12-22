import { useMemo } from "react";
import type { SampleFile } from "@/core/domain";
import { SampleHighlighter } from "../model";
import styles from "./Samples.module.css";

/** The file text as it sits on disk, tinted by file type. */
export function SampleCode({ file }: { file: SampleFile }) {
  const lines = useMemo(() => new SampleHighlighter(file.extension).lines(file.content), [file]);
  return (
    <pre className={styles.code}>
      {lines.map((segments, i) => (
        <span key={i} className={styles.line}>
          {segments.map((s, j) => (
            <span key={j} data-tone={s.tone}>
              {s.text}
            </span>
          ))}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}
