import type { ReactNode } from "react";
import styles from "./ui.module.css";

interface PillProps {
  children: ReactNode;
  active?: boolean;
  /** When given, the pill renders as a button. */
  onClick?: () => void;
}

/** Small rounded tag; clickable when onClick is set. */
export function Pill({ children, active = false, onClick }: PillProps) {
  if (onClick) {
    return (
      <button type="button" className={styles.pill} data-active={active} onClick={onClick}>
        {children}
      </button>
    );
  }
  return (
    <span className={styles.pill} data-active={active}>
      {children}
    </span>
  );
}
