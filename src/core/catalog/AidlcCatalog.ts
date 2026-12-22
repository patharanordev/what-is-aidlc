import {
  Stage,
  type DocumentSample, type Gate, type Phase, type PhaseId, type Profile, type ReworkCase, type Role,
  type SharedDocument, type StageId, type Term, type UnitKind,
} from "@/core/domain";

export interface AidlcCatalogParts {
  roles: readonly Role[];
  phases: readonly Phase[];
  stages: readonly Stage[];
  profiles: readonly Profile[];
  gates: readonly Gate[];
  reworkCases: readonly ReworkCase[];
  terms: readonly Term[];
  unitKinds: readonly UnitKind[];
  sharedDocuments: readonly SharedDocument[];
  samples: readonly DocumentSample[];
}

/** Read-only aggregate of all AI-DLC content with indexed lookups. Build it via CatalogFactory. */
export class AidlcCatalog {
  readonly roles: readonly Role[];
  readonly phases: readonly Phase[];
  readonly stages: readonly Stage[];
  readonly profiles: readonly Profile[];
  readonly gates: readonly Gate[];
  readonly reworkCases: readonly ReworkCase[];
  readonly terms: readonly Term[];
  readonly unitKinds: readonly UnitKind[];
  readonly sharedDocuments: readonly SharedDocument[];
  readonly samples: readonly DocumentSample[];

  private readonly stagesById: ReadonlyMap<StageId, Stage>;
  private readonly stagesByPhase: ReadonlyMap<PhaseId, readonly Stage[]>;
  private readonly profilesByKey: ReadonlyMap<string, Profile>;
  private readonly reworkByKey: ReadonlyMap<string, ReworkCase>;
  private readonly termsByKey: ReadonlyMap<string, Term>;
  private readonly samplesByDocument: ReadonlyMap<string, DocumentSample>;

  constructor(parts: AidlcCatalogParts) {
    this.roles = parts.roles;
    this.phases = parts.phases;
    this.stages = [...parts.stages].sort(Stage.compare);
    this.profiles = parts.profiles;
    this.gates = parts.gates;
    this.reworkCases = parts.reworkCases;
    this.terms = parts.terms;
    this.unitKinds = parts.unitKinds;
    this.sharedDocuments = parts.sharedDocuments;
    this.samples = parts.samples;

    this.stagesById = new Map(this.stages.map((s) => [s.id, s]));
    this.stagesByPhase = AidlcCatalog.groupByPhase(this.stages);
    this.profilesByKey = new Map(parts.profiles.map((p) => [p.key, p]));
    this.reworkByKey = new Map(parts.reworkCases.map((r) => [r.key, r]));
    this.termsByKey = new Map(parts.terms.map((t) => [t.key, t]));
    this.samplesByDocument = new Map(parts.samples.flatMap((s) => s.documents.map((d) => [d, s] as const)));
  }

  findStage(id: StageId): Stage | undefined {
    return this.stagesById.get(id);
  }

  stage(id: StageId): Stage {
    return AidlcCatalog.required(this.stagesById.get(id), `Unknown stage ${id}`);
  }

  profile(key: string): Profile {
    return AidlcCatalog.required(this.profilesByKey.get(key), `Unknown profile ${key}`);
  }

  findProfile(key: string | null): Profile | null {
    return key ? (this.profilesByKey.get(key) ?? null) : null;
  }

  findReworkCase(key: string): ReworkCase | undefined {
    return this.reworkByKey.get(key);
  }

  findTerm(key: string): Term | undefined {
    return this.termsByKey.get(key);
  }

  /** Example files for a document name as stages and shared files list it. */
  findSample(documentName: string): DocumentSample | undefined {
    return this.samplesByDocument.get(documentName);
  }

  stagesOf(phaseId: PhaseId): readonly Stage[] {
    return this.stagesByPhase.get(phaseId) ?? [];
  }

  gateAfter(phaseId: PhaseId): Gate | undefined {
    return this.gates.find((g) => g.afterPhase === phaseId);
  }

  profilesRunning(stageId: StageId): Profile[] {
    return this.profiles.filter((p) => p.runs(stageId));
  }

  reworkCasesTouching(stageId: StageId): ReworkCase[] {
    return this.reworkCases.filter((r) => r.touches(stageId));
  }

  termsFor(stageId: StageId): Term[] {
    return this.terms.filter((t) => t.relatesTo(stageId));
  }

  /** Stages any of the roles take part in; limited to the profile when given. */
  stagesInvolving(roles: ReadonlySet<Role>, profile: Profile | null): Stage[] {
    return this.stages.filter((s) => s.involvesAny(roles) && (!profile || profile.runs(s.id)));
  }

  private static groupByPhase(stages: readonly Stage[]): Map<PhaseId, Stage[]> {
    const groups = new Map<PhaseId, Stage[]>();
    for (const stage of stages) {
      const group = groups.get(stage.phaseId) ?? [];
      group.push(stage);
      groups.set(stage.phaseId, group);
    }
    return groups;
  }

  private static required<T>(value: T | undefined, message: string): T {
    if (value === undefined) throw new RangeError(message);
    return value;
  }
}
