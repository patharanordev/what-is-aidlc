import {
  DocumentSample, Gate, Phase, Profile, ReworkCase, SharedDocument, Stage, Term, UnitKind,
  type StageId,
} from "@/core/domain";
import { AidlcCatalog } from "./AidlcCatalog";
import type { CatalogData } from "./CatalogData";
import { CatalogValidationError } from "./CatalogValidationError";

/** Builds an AidlcCatalog from raw data after checking every cross-reference. */
export class CatalogFactory {
  private readonly issues: string[] = [];

  private constructor(private readonly data: CatalogData) {}

  static create(data: CatalogData): AidlcCatalog {
    return new CatalogFactory(data).build();
  }

  private build(): AidlcCatalog {
    const stages = this.collect(this.data.stages, (s) => new Stage(s), "stage");
    this.checkUniqueStages(stages);
    const stageIds = new Set(stages.map((s) => s.id));
    this.checkStages(stages);
    this.checkProfiles(stageIds);
    this.checkReferences(stageIds);
    const samples = this.collect(this.data.samples, (s) => new DocumentSample(s), "sample");
    this.checkSamples(samples, stages);
    if (this.issues.length > 0) throw new CatalogValidationError(this.issues);

    return new AidlcCatalog({
      roles: [...this.data.roles],
      phases: this.data.phases.map((p) => new Phase(p)),
      stages,
      profiles: this.data.profiles.map((p) => new Profile(p)),
      gates: this.data.gates.map((g) => new Gate(g)),
      reworkCases: this.data.reworkCases.map((r) => new ReworkCase(r)),
      terms: this.data.terms.map((t) => new Term(t)),
      unitKinds: this.data.unitKinds.map((k) => new UnitKind(k)),
      sharedDocuments: this.data.sharedDocuments.map((d) => new SharedDocument(d)),
      samples,
    });
  }

  /** Constructs each item, turning constructor errors into issues. */
  private collect<P, T>(items: readonly P[], make: (props: P) => T, kind: string): T[] {
    const built: T[] = [];
    for (const props of items) {
      try {
        built.push(make(props));
      } catch (error) {
        this.issues.push(`${kind}: ${(error as Error).message}`);
      }
    }
    return built;
  }

  private checkUniqueStages(stages: readonly Stage[]): void {
    const seen = new Set<StageId>();
    for (const stage of stages) {
      if (seen.has(stage.id)) this.issues.push(`duplicate stage id ${stage.id}`);
      seen.add(stage.id);
    }
  }

  private checkStages(stages: readonly Stage[]): void {
    const phaseIds = new Set<number>(this.data.phases.map((p) => p.id));
    const roles = new Set(this.data.roles);
    for (const stage of stages) {
      if (!phaseIds.has(stage.phaseId)) this.issues.push(`stage ${stage.id}: phase ${stage.phaseId} is not defined`);
      for (const role of stage.roles) {
        if (!roles.has(role)) this.issues.push(`stage ${stage.id}: unknown role "${role}"`);
      }
    }
  }

  private checkProfiles(stageIds: ReadonlySet<StageId>): void {
    for (const profile of this.data.profiles) {
      this.collect([profile], (p) => new Profile(p), "profile");
      this.requireStages(`profile ${profile.key}`, profile.stageIds, stageIds);
    }
  }

  private checkReferences(stageIds: ReadonlySet<StageId>): void {
    for (const gate of this.data.gates) {
      if (gate.closingStageId) this.requireStages(`gate "${gate.label}"`, [gate.closingStageId], stageIds);
    }
    for (const rework of this.data.reworkCases) {
      this.requireStages(`rework ${rework.key}`, [rework.fromStageId, ...rework.toStageIds], stageIds);
    }
    for (const term of this.data.terms) this.requireStages(`term ${term.key}`, term.stageIds, stageIds);
  }

  /** Every sample must explain a document some stage or shared file names, and only once. */
  private checkSamples(samples: readonly DocumentSample[], stages: readonly Stage[]): void {
    const known = new Set([...stages.flatMap((s) => s.documents), ...this.data.sharedDocuments.map((d) => d.path)]);
    const seen = new Set<string>();
    for (const name of samples.flatMap((s) => s.documents)) {
      if (!known.has(name)) this.issues.push(`sample: no stage or shared file lists "${name}"`);
      if (seen.has(name)) this.issues.push(`sample: more than one sample for "${name}"`);
      seen.add(name);
    }
  }

  private requireStages(owner: string, ids: readonly StageId[], known: ReadonlySet<StageId>): void {
    for (const id of ids) if (!known.has(id)) this.issues.push(`${owner}: unknown stage ${id}`);
  }
}
