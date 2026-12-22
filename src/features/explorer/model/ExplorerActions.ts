import type { Role, StageId } from "@/core/domain";
import type { ExplorerState } from "./ExplorerState";
import type { Selection } from "./Selection";

type Updater = (update: (state: ExplorerState) => ExplorerState) => void;

/** Stable, bound callbacks that apply ExplorerState transitions through a setState-like updater. */
export class ExplorerActions {
  constructor(private readonly update: Updater) {}

  readonly chooseProfile = (key: string | null): void => this.update((s) => s.withProfile(key));
  readonly toggleRole = (role: Role): void => this.update((s) => s.toggleRole(role));
  readonly search = (query: string): void => this.update((s) => s.withQuery(query));
  readonly select = (selection: Selection): void => this.update((s) => s.select(selection));
  readonly selectStage = (id: StageId): void => this.select({ kind: "stage", id });
  readonly selectTerm = (key: string): void => this.select({ kind: "term", key });
  readonly selectRework = (key: string): void => this.select({ kind: "rework", key });
  readonly dismiss = (): void => this.update((s) => s.dismiss());
}
