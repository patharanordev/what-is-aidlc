import type { Role } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/shadcn";
import styles from "./FilterBar.module.css";

interface RoleFilterProps {
  roles: readonly Role[];
  selected: ReadonlySet<Role>;
  onToggle: (role: Role) => void;
}

/** Multiple choice: one toggle per human role. */
export function RoleFilter({ roles, selected, onToggle }: RoleFilterProps) {
  const { t } = useI18n();
  const onValueChange = (values: string[]) => {
    const next = new Set(values);
    const changed = roles.find((role) => next.has(role) !== selected.has(role));
    if (changed) onToggle(changed);
  };
  return (
    <div className={styles.row}>
      <span className={styles.label} aria-hidden>
        {t.filters.role}
      </span>
      <ToggleGroup
        type="multiple"
        variant="ink"
        size="sm"
        aria-label={t.filters.role}
        className={styles.options}
        value={[...selected]}
        onValueChange={onValueChange}
      >
        {roles.map((role) => (
          <ToggleGroupItem key={role} value={role}>
            {role}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
