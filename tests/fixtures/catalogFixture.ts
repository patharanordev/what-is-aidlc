import type { CatalogData } from "@/core/catalog";
import { l } from "../support/l";

/** Small, hand-made catalog so model tests do not depend on the real content. */
export const catalogFixture: CatalogData = {
  roles: ["PO", "Dev", "QA"],
  phases: [
    { id: 0, name: "Initialization", description: l("auto"), color: "var(--p0)" },
    { id: 1, name: "Ideation", description: l("why"), color: "var(--p1)" },
    { id: 2, name: "Inception", description: l("what"), color: "var(--p2)" },
  ],
  stages: [
    { id: "0.1", name: "Scaffold", condition: l("all"), documents: ["aidlc-state.md"], lead: "orchestrator", support: "—", humanDuty: l("—"), roles: [] },
    { id: "1.1", name: "Intent", condition: l("some"), documents: ["intent-statement.md"], lead: "product", support: "architect", humanDuty: l("PO answers"), roles: ["PO"] },
    { id: "1.2", name: "Approval", condition: l("some"), documents: ["initiative-brief.md"], lead: "delivery", support: "—", humanDuty: l("Sponsor approves"), roles: ["PO"] },
    { id: "2.1", name: "Requirements", condition: l("all"), documents: ["requirements.md", "Requirements-Notes.md"], lead: "product", support: "—", humanDuty: l("Team reviews"), roles: ["PO", "Dev", "QA"], note: l("mob") },
    { id: "2.10", name: "Units", condition: l("some"), documents: ["unit-of-work.md"], lead: "architect", support: "delivery", humanDuty: l("Tech lead"), roles: ["Dev"] },
  ],
  profiles: [
    { key: "full", command: "/aidlc full", useWhen: l("all"), depth: "Standard", avoidWhen: l("—"), stageIds: ["1.1", "1.2", "2.1", "2.10"] },
    { key: "lite", command: "/aidlc lite", useWhen: l("fast"), depth: "Minimal", avoidWhen: l("big"), stageIds: ["2.1"] },
  ],
  gates: [
    { afterPhase: 0, label: l("no gate"), closingStageId: null },
    { afterPhase: 1, label: l("Gate 1"), closingStageId: "1.2" },
  ],
  reworkCases: [
    { key: "scope", title: l("Scope changed"), fromStageId: "2.10", toStageIds: ["2.1", "1.1"], effect: l("re-plan"), decider: l("PO") },
    { key: "retry", title: l("Retry"), fromStageId: "2.1", toStageIds: ["2.1"], effect: l("revise"), decider: l("owner"), example: l("any stage") },
  ],
  terms: [
    { key: "unit", title: l("Unit"), summary: l("work piece"), paragraphs: [l("A unit.")], stageIds: ["2.10"], showUnitKinds: true },
  ],
  unitKinds: [{ key: "service", meaning: l("backend"), effect: l("all NFR") }],
  sharedDocuments: [{ path: "audit/<host>.md", scope: l("record"), purpose: l("audit trail") }],
  samples: [
    { documents: ["requirements.md"], files: [{ path: "r/requirements.md", content: "# Requirements\n", fidelity: "named", note: l("ids are ours") }] },
    { documents: ["audit/<host>.md"], files: [{ path: "r/audit/pc.md", content: "## Stage Start\n", fidelity: "documented", note: l("one block per event") }] },
  ],
};
