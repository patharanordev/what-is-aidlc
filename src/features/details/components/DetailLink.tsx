import type { ReactNode } from "react";
import type { Selection } from "@/features/explorer/model";
import styles from "./Detail.module.css";

interface DetailLinkProps {
  to: Selection;
  onNavigate: (selection: Selection) => void;
  children: ReactNode;
}

/** In-panel link that changes the selection instead of the URL. */
export function DetailLink({ to, onNavigate, children }: DetailLinkProps) {
  return (
    <button type="button" className={styles.link} onClick={() => onNavigate(to)}>
      {children}
    </button>
  );
}
