import type { Profile, Role } from "@/core/domain";
import { DocumentSearchBox } from "./DocumentSearchBox";
import styles from "./FilterBar.module.css";
import { ProfileFilter } from "./ProfileFilter";
import { RoleFilter } from "./RoleFilter";

interface FilterBarProps {
  profiles: readonly Profile[];
  roles: readonly Role[];
  profileKey: string | null;
  selectedRoles: ReadonlySet<Role>;
  query: string;
  onProfile: (key: string | null) => void;
  onRole: (role: Role) => void;
  onQuery: (query: string) => void;
}

/** Profile, role and document-search controls in one block. */
export function FilterBar(props: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <ProfileFilter profiles={props.profiles} selectedKey={props.profileKey} onSelect={props.onProfile} />
      <RoleFilter roles={props.roles} selected={props.selectedRoles} onToggle={props.onRole} />
      <DocumentSearchBox value={props.query} onChange={props.onQuery} />
    </div>
  );
}
