import type { Role } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import { Chip } from "@/shared/ui";
import styles from "./FilterBar.module.css";

interface RoleFilterProps {
  roles: readonly Role[];
  selected: ReadonlySet<Role>;
  onToggle: (role: Role) => void;
}

/** Multi-choice chips for human roles. */
export function RoleFilter({ roles, selected, onToggle }: RoleFilterProps) {
  const { t } = useI18n();
  return (
    <div className={styles.row} role="group" aria-label={t.filters.role}>
      <span className={styles.label}>{t.filters.role}</span>
      {roles.map((role) => (
        <Chip key={role} label={role} variant="ink" pressed={selected.has(role)} onToggle={() => onToggle(role)} />
      ))}
    </div>
  );
}
