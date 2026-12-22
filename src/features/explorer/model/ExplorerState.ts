import { Stage, type PhaseId, type Role } from "@/core/domain";
import { NO_SELECTION, sameSelection, type Selection } from "./Selection";

interface ExplorerFields {
  profileKey: string | null;
  roles: ReadonlySet<Role>;
  query: string;
  selection: Selection;
  panelOpen: boolean;
  sample: string | null;
  expanded: ReadonlySet<PhaseId>;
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
  /** Document name whose sample is open beside the panel, or null. */
  readonly sample: string | null;
  /** Phases opened in the flow to show their stages. */
  readonly expanded: ReadonlySet<PhaseId>;

  private constructor(fields: ExplorerFields) {
    this.profileKey = fields.profileKey;
    this.roles = fields.roles;
    this.query = fields.query;
    this.selection = fields.selection;
    this.panelOpen = fields.panelOpen;
    this.sample = fields.sample;
    this.expanded = fields.expanded;
  }

  static initial(): ExplorerState {
    return new ExplorerState({ profileKey: null, roles: new Set(), query: "", selection: NO_SELECTION, panelOpen: true, sample: null, expanded: new Set() });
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

  /**
   * Selects an item, or clears it when selected again.
   * Opens the selected stage's phase and any phases in `reveal` (e.g. both ends of a rework path).
   */
  select(selection: Selection, reveal: readonly PhaseId[] = []): ExplorerState {
    if (this.isSelected(selection)) return this.copy({ selection: NO_SELECTION });
    const opened = selection.kind === "stage" ? [...reveal, Stage.phaseOf(selection.id)] : reveal;
    return this.copy({ selection, expanded: new Set([...this.expanded, ...opened]) });
  }

  /** Opens a closed phase or closes an open one. */
  togglePhase(id: PhaseId): ExplorerState {
    const expanded = new Set(this.expanded);
    if (!expanded.delete(id)) expanded.add(id);
    return this.copy({ expanded });
  }

  expandAll(ids: readonly PhaseId[]): ExplorerState {
    return this.copy({ expanded: new Set(ids) });
  }

  collapseAll(): ExplorerState {
    return this.copy({ expanded: new Set() });
  }

  /** Opens the sample for a document name, or closes it when opened again. */
  openSample(documentName: string): ExplorerState {
    return this.copy({ sample: this.sample === documentName ? null : documentName });
  }

  closeSample(): ExplorerState {
    return this.copy({ sample: null });
  }

  /** Closes the detail panel and drops the selection and any open sample. */
  dismiss(): ExplorerState {
    return new ExplorerState({ ...this.fields(), selection: NO_SELECTION, panelOpen: false, sample: null });
  }

  /** Any interaction reopens the panel. */
  private copy(changes: Partial<ExplorerFields>): ExplorerState {
    return new ExplorerState({ ...this.fields(), ...changes, panelOpen: true });
  }

  private fields(): ExplorerFields {
    const { profileKey, roles, query, selection, panelOpen, sample, expanded } = this;
    return { profileKey, roles, query, selection, panelOpen, sample, expanded };
  }
}
