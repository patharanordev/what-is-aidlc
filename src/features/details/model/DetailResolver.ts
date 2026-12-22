import type { AidlcCatalog } from "@/core/catalog";
import type { ExplorerState } from "@/features/explorer/model";
import { DocumentSearch } from "@/features/search/model";
import type { DetailView } from "./DetailView";

type Step = (state: ExplorerState) => DetailView | null;

/**
 * Chain of responsibility: the first step that can explain the state wins.
 * Order: explicit selection → search → roles → profile → home.
 */
export class DetailResolver {
  private readonly search: DocumentSearch;
  private readonly steps: readonly Step[];

  constructor(private readonly catalog: AidlcCatalog) {
    this.search = new DocumentSearch(catalog);
    this.steps = [
      (s) => this.fromSelection(s),
      (s) => this.fromSearch(s),
      (s) => this.fromRoles(s),
      (s) => this.fromProfile(s),
    ];
  }

  resolve(state: ExplorerState): DetailView {
    for (const step of this.steps) {
      const view = step(state);
      if (view) return view;
    }
    return { kind: "home" };
  }

  private fromSelection(state: ExplorerState): DetailView | null {
    const { selection } = state;
    switch (selection.kind) {
      case "stage": {
        const stage = this.catalog.findStage(selection.id);
        if (!stage) return null;
        return {
          kind: "stage",
          stage,
          profiles: this.catalog.profilesRunning(stage.id),
          terms: this.catalog.termsFor(stage.id),
          reworkCases: this.catalog.reworkCasesTouching(stage.id),
        };
      }
      case "term": {
        const term = this.catalog.findTerm(selection.key);
        return term ? { kind: "term", term } : null;
      }
      case "rework": {
        const rework = this.catalog.findReworkCase(selection.key);
        return rework ? { kind: "rework", rework } : null;
      }
      default:
        return null;
    }
  }

  private fromSearch(state: ExplorerState): DetailView | null {
    return state.searchTerm ? { kind: "search", result: this.search.search(state.searchTerm) } : null;
  }

  private fromRoles(state: ExplorerState): DetailView | null {
    if (state.roles.size === 0) return null;
    const profile = this.catalog.findProfile(state.profileKey);
    return { kind: "roles", roles: [...state.roles], stages: this.catalog.stagesInvolving(state.roles, profile), profile };
  }

  private fromProfile(state: ExplorerState): DetailView | null {
    const profile = this.catalog.findProfile(state.profileKey);
    if (!profile) return null;
    const stages = this.catalog.stages.filter((s) => profile.runs(s.id));
    return {
      kind: "profile",
      profile,
      stages,
      documentCount: stages.reduce((sum, s) => sum + s.documents.length, 0),
      gates: this.catalog.gates.filter((g) => g.isVerification).map((gate) => ({ gate, status: gate.statusFor(profile) })),
    };
  }
}
