import type {
  DocumentSampleProps, GateProps, PhaseProps, ProfileProps, ReworkCaseProps, Role,
  SharedDocumentProps, StageProps, TermProps, UnitKindProps,
} from "@/core/domain";

/** Raw, serializable content the catalog is built from. */
export interface CatalogData {
  roles: readonly Role[];
  phases: readonly PhaseProps[];
  stages: readonly StageProps[];
  profiles: readonly ProfileProps[];
  gates: readonly GateProps[];
  reworkCases: readonly ReworkCaseProps[];
  terms: readonly TermProps[];
  unitKinds: readonly UnitKindProps[];
  sharedDocuments: readonly SharedDocumentProps[];
  /** Example files for some document names. */
  samples: readonly DocumentSampleProps[];
}
