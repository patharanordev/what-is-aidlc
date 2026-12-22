import type { Profile } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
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
  const { t } = useI18n();
  return (
    <div className={styles.row} role="group" aria-label={t.filters.profile}>
      <span className={styles.label}>{t.filters.profile}</span>
      <Chip label={t.filters.all} pressed={selectedKey === null} onToggle={() => onSelect(null)} />
      {profiles.map((p) => (
        <Chip key={p.key} label={`${p.key} (${p.stageCount})`} pressed={selectedKey === p.key} onToggle={() => onSelect(p.key)} />
      ))}
    </div>
  );
}
