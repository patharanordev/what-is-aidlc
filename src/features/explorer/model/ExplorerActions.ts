import type { PhaseId, Role, StageId } from "@/core/domain";
import type { ExplorerState } from "./ExplorerState";
import type { Selection } from "./Selection";

type Updater = (update: (state: ExplorerState) => ExplorerState) => void;
/** Phases to open when something is selected, e.g. both ends of a rework path. */
export type PhaseRevealer = (selection: Selection) => readonly PhaseId[];

/** Stable, bound callbacks that apply ExplorerState transitions through a setState-like updater. */
export class ExplorerActions {
  constructor(
    private readonly update: Updater,
    private readonly reveal: PhaseRevealer = () => [],
  ) {}

  readonly chooseProfile = (key: string | null): void => this.update((s) => s.withProfile(key));
  readonly toggleRole = (role: Role): void => this.update((s) => s.toggleRole(role));
  readonly search = (query: string): void => this.update((s) => s.withQuery(query));
  readonly select = (selection: Selection): void => this.update((s) => s.select(selection, this.reveal(selection)));
  readonly togglePhase = (id: PhaseId): void => this.update((s) => s.togglePhase(id));
  readonly expandAll = (ids: readonly PhaseId[]): void => this.update((s) => s.expandAll(ids));
  readonly collapseAll = (): void => this.update((s) => s.collapseAll());
  readonly selectStage = (id: StageId): void => this.select({ kind: "stage", id });
  readonly selectTerm = (key: string): void => this.select({ kind: "term", key });
  readonly selectRework = (key: string): void => this.select({ kind: "rework", key });
  readonly openSample = (documentName: string): void => this.update((s) => s.openSample(documentName));
  readonly closeSample = (): void => this.update((s) => s.closeSample());
  readonly dismiss = (): void => this.update((s) => s.dismiss());
}
