import type { Gate, GateStatus, Profile, ReworkCase, Role, Stage, Term } from "@/core/domain";
import type { SearchResult } from "@/features/search/model";

export interface GateSummary {
  gate: Gate;
  status: GateStatus;
}

/** What the detail panel shows; one variant per panel. */
export type DetailView =
  | { kind: "home" }
  | { kind: "stage"; stage: Stage; profiles: readonly Profile[]; terms: readonly Term[]; reworkCases: readonly ReworkCase[] }
  | { kind: "term"; term: Term }
  | { kind: "rework"; rework: ReworkCase }
  | { kind: "search"; result: SearchResult }
  | { kind: "roles"; roles: readonly Role[]; stages: readonly Stage[]; profile: Profile | null }
  | { kind: "profile"; profile: Profile; stages: readonly Stage[]; documentCount: number; gates: readonly GateSummary[] };
