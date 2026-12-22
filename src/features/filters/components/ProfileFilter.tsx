import type { Profile } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/shadcn";
import styles from "./FilterBar.module.css";

interface ProfileFilterProps {
  profiles: readonly Profile[];
  selectedKey: string | null;
  /** null means "all profiles". */
  onSelect: (key: string | null) => void;
}

const ALL = "__all__";

/** Single choice: one option per workflow profile plus "all"; clicking the chosen one again clears it. */
export function ProfileFilter({ profiles, selectedKey, onSelect }: ProfileFilterProps) {
  const { t } = useI18n();
  return (
    <div className={styles.row}>
      <span className={styles.label} aria-hidden>
        {t.filters.profile}
      </span>
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        aria-label={t.filters.profile}
        className={styles.options}
        value={selectedKey ?? ALL}
        onValueChange={(value) => onSelect(value === ALL || value === "" ? null : value)}
      >
        <ToggleGroupItem value={ALL}>{t.filters.all}</ToggleGroupItem>
        {profiles.map((p) => (
          <ToggleGroupItem key={p.key} value={p.key}>{`${p.key} (${p.stageCount})`}</ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
