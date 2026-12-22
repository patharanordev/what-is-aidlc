import type { Role } from "@/core/domain";
import { Chip } from "@/shared/ui";
import styles from "./FilterBar.module.css";

interface RoleFilterProps {
  roles: readonly Role[];
  selected: ReadonlySet<Role>;
  onToggle: (role: Role) => void;
}

/** Multi-choice chips for human roles. */
export function RoleFilter({ roles, selected, onToggle }: RoleFilterProps) {
  return (
    <div className={styles.row} role="group" aria-label="Role">
      <span className={styles.label}>Role</span>
      {roles.map((role) => (
        <Chip key={role} label={role} variant="ink" pressed={selected.has(role)} onToggle={() => onToggle(role)} />
      ))}
    </div>
  );
}
