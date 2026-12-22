import type { CSSProperties, ReactNode } from "react";
import type { Phase } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import styles from "./Flow.module.css";

interface PhaseSectionProps {
  phase: Phase;
  children: ReactNode;
}

/** A phase box holding its stage cards; the phase color drives accents via a CSS variable. */
export function PhaseSection({ phase, children }: PhaseSectionProps) {
  const { t, text } = useI18n();
  const style = { "--phase-color": phase.color } as CSSProperties;
  return (
    <section className={styles.phase} style={style} data-phase={phase.id} aria-labelledby={`phase-${phase.id}`}>
      <h2 id={`phase-${phase.id}`} className={styles.phaseTitle}>
        <span className={styles.phaseLabel}>{t.flow.phase(phase.id)}</span> {phase.name}
      </h2>
      <p className={styles.phaseDesc}>{text(phase.description)}</p>
      <div className={styles.stages}>{children}</div>
    </section>
  );
}
