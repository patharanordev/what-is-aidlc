import type { StageProps } from "@/core/domain";

/** Phase 0 stages. */
export const initializationStages: readonly StageProps[] = [
  {
    id: "0.1",
    name: "Workspace Scaffold",
    condition: "ทุก profile",
    documents: ["โฟลเดอร์ record ของ intent: aidlc/spaces/<space>/intents/<YYMMDD>-<label>/"],
    lead: "orchestrator",
    support: "—",
    humanDuty: "Tech Lead หรือ Delivery Manager เลือก profile แล้วสั่ง /aidlc",
    roles: ["Architect / Tech Lead", "Delivery Manager"],
  },
  {
    id: "0.2",
    name: "Workspace Detection",
    condition: "ทุก profile",
    documents: ["aidlc-state.md"],
    lead: "orchestrator",
    support: "—",
    humanDuty: "Tech Lead ดูว่าระบบตรวจ stack ถูก (greenfield/brownfield, ภาษา, framework)",
    roles: ["Architect / Tech Lead"],
  },
  {
    id: "0.3",
    name: "State Initialization",
    condition: "ทุก profile",
    documents: ["aidlc-state.md", "audit/<host>-<clone>.md", "project-description.json"],
    lead: "orchestrator",
    support: "—",
    humanDuty: "—",
    roles: [],
  },
];
