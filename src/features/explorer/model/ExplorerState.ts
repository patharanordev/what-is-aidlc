import type { Role } from "@/core/domain";
import { NO_SELECTION, sameSelection, type Selection } from "./Selection";

interface ExplorerFields {
  profileKey: string | null;
  roles: ReadonlySet<Role>;
  query: string;
  selection: Selection;
  panelOpen: boolean;
}

/** Immutable UI state of the explorer; each transition returns a new instance. */
export class ExplorerState {
  readonly profileKey: string | null;
  readonly roles: ReadonlySet<Role>;
  /** Raw text of the search box. */
  readonly query: string;
  readonly selection: Selection;
  /** False after the user closes the detail sheet; reopens on the next interaction. */
  readonly panelOpen: boolean;

  private constructor(fields: ExplorerFields) {
    this.profileKey = fields.profileKey;
    this.roles = fields.roles;
    this.query = fields.query;
    this.selection = fields.selection;
    this.panelOpen = fields.panelOpen;
  }

  static initial(): ExplorerState {
    return new ExplorerState({ profileKey: null, roles: new Set(), query: "", selection: NO_SELECTION, panelOpen: true });
  }

  get searchTerm(): string {
    return this.query.trim();
  }

  /** True when the detail panel has something besides the home view. */
  get hasContext(): boolean {
    return this.selection.kind !== "none" || this.searchTerm !== "" || this.roles.size > 0 || this.profileKey !== null;
  }

  isSelected(selection: Selection): boolean {
    return sameSelection(this.selection, selection);
  }

  /** Picks a profile, or clears it when picked again. Clears the selection. */
  withProfile(key: string | null): ExplorerState {
    const profileKey = key === this.profileKey ? null : key;
    return this.copy({ profileKey, selection: NO_SELECTION });
  }

  toggleRole(role: Role): ExplorerState {
    const roles = new Set(this.roles);
    if (!roles.delete(role)) roles.add(role);
    return this.copy({ roles });
  }

  withQuery(query: string): ExplorerState {
    return this.copy({ query });
  }

  /** Selects an item, or clears it when selected again. */
  select(selection: Selection): ExplorerState {
    return this.copy({ selection: this.isSelected(selection) ? NO_SELECTION : selection });
  }

  /** Closes the detail panel and drops the selection. */
  dismiss(): ExplorerState {
    return new ExplorerState({ ...this.fields(), selection: NO_SELECTION, panelOpen: false });
  }

  /** Any interaction reopens the panel. */
  private copy(changes: Partial<ExplorerFields>): ExplorerState {
    return new ExplorerState({ ...this.fields(), ...changes, panelOpen: true });
  }

  private fields(): ExplorerFields {
    const { profileKey, roles, query, selection, panelOpen } = this;
    return { profileKey, roles, query, selection, panelOpen };
  }
}
