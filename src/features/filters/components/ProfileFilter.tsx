import type { Profile } from "@/core/domain";
import { Chip } from "@/shared/ui";
import styles from "./FilterBar.module.css";

interface ProfileFilterProps {
  profiles: readonly Profile[];
  selectedKey: string | null;
  /** null means "all profiles". */
  onSelect: (key: string | null) => void;
}

/** Single-choice chips: one per workflow profile plus "all". */
export function ProfileFilter({ profiles, selectedKey, onSelect }: ProfileFilterProps) {
  return (
    <div className={styles.row} role="group" aria-label="Profile">
      <span className={styles.label}>Profile</span>
      <Chip label="ทั้งหมด" pressed={selectedKey === null} onToggle={() => onSelect(null)} />
      {profiles.map((p) => (
        <Chip key={p.key} label={`${p.key} (${p.stageCount})`} pressed={selectedKey === p.key} onToggle={() => onSelect(p.key)} />
      ))}
    </div>
  );
}
