import type { CatalogData } from "@/core/catalog";

/** Small, hand-made catalog so model tests do not depend on the real content. */
export const catalogFixture: CatalogData = {
  roles: ["PO", "Dev", "QA"],
  phases: [
    { id: 0, name: "Initialization", description: "auto", color: "var(--p0)" },
    { id: 1, name: "Ideation", description: "why", color: "var(--p1)" },
    { id: 2, name: "Inception", description: "what", color: "var(--p2)" },
  ],
  stages: [
    { id: "0.1", name: "Scaffold", condition: "all", documents: ["aidlc-state.md"], lead: "orchestrator", support: "—", humanDuty: "—", roles: [] },
    { id: "1.1", name: "Intent", condition: "some", documents: ["intent-statement.md"], lead: "product", support: "architect", humanDuty: "PO answers", roles: ["PO"] },
    { id: "1.2", name: "Approval", condition: "some", documents: ["initiative-brief.md"], lead: "delivery", support: "—", humanDuty: "Sponsor approves", roles: ["PO"] },
    { id: "2.1", name: "Requirements", condition: "all", documents: ["requirements.md", "Requirements-Notes.md"], lead: "product", support: "—", humanDuty: "Team reviews", roles: ["PO", "Dev", "QA"], note: "mob" },
    { id: "2.10", name: "Units", condition: "some", documents: ["unit-of-work.md"], lead: "architect", support: "delivery", humanDuty: "Tech lead", roles: ["Dev"] },
  ],
  profiles: [
    { key: "full", command: "/aidlc full", useWhen: "all", depth: "Standard", avoidWhen: "—", stageIds: ["1.1", "1.2", "2.1", "2.10"] },
    { key: "lite", command: "/aidlc lite", useWhen: "fast", depth: "Minimal", avoidWhen: "big", stageIds: ["2.1"] },
  ],
  gates: [
    { afterPhase: 0, label: "no gate", closingStageId: null },
    { afterPhase: 1, label: "Gate 1", closingStageId: "1.2" },
  ],
  reworkCases: [
    { key: "scope", title: "Scope changed", fromStageId: "2.10", toStageIds: ["2.1", "1.1"], effect: "re-plan", decider: "PO" },
    { key: "retry", title: "Retry", fromStageId: "2.1", toStageIds: ["2.1"], effect: "revise", decider: "owner", example: "any stage" },
  ],
  terms: [
    { key: "unit", title: "Unit", summary: "work piece", paragraphs: ["A unit."], stageIds: ["2.10"], showUnitKinds: true },
  ],
  unitKinds: [{ key: "service", meaning: "backend", effect: "all NFR" }],
  sharedDocuments: [{ path: "audit/<host>.md", scope: "record", purpose: "audit trail" }],
};
