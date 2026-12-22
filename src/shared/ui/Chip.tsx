import styles from "./ui.module.css";

interface ChipProps {
  label: string;
  pressed: boolean;
  onToggle: () => void;
  /** "accent" for single choice, "ink" for multi choice. */
  variant?: "accent" | "ink";
}

/** Toggle button shaped like a rounded chip. */
export function Chip({ label, pressed, onToggle, variant = "accent" }: ChipProps) {
  return (
    <button type="button" className={styles.chip} data-variant={variant} aria-pressed={pressed} onClick={onToggle}>
      {label}
    </button>
  );
}
