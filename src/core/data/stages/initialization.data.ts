import type { StageProps } from "@/core/domain";

/** Phase 0 stages. */
export const initializationStages: readonly StageProps[] = [
  {
    id: "0.1",
    name: "Workspace Scaffold",
    condition: {
      en: "All profiles",
      th: "ทุก profile",
    },
    documents: [],
    lead: "orchestrator",
    support: "—",
    humanDuty: {
      en: "Tech Lead or Delivery Manager picks a profile and runs /aidlc",
      th: "Tech Lead หรือ Delivery Manager เลือก profile แล้วสั่ง /aidlc",
    },
    roles: ["Architect / Tech Lead", "Delivery Manager"],
    note: {
      en: "Creates the intent record folder aidlc/spaces/<space>/intents/<YYMMDD>-<label>/; the initialization/ folder itself stays empty",
      th: "สร้างโฟลเดอร์ record ของ intent ที่ aidlc/spaces/<space>/intents/<YYMMDD>-<label>/ ส่วนโฟลเดอร์ initialization/ ว่าง",
    },
  },
  {
    id: "0.2",
    name: "Workspace Detection",
    condition: {
      en: "All profiles",
      th: "ทุก profile",
    },
    documents: ["aidlc-state.md"],
    lead: "orchestrator",
    support: "—",
    humanDuty: {
      en: "Tech Lead checks the detected stack (greenfield/brownfield, language, framework)",
      th: "Tech Lead ดูว่าระบบตรวจ stack ถูก (greenfield/brownfield, ภาษา, framework)",
    },
    roles: ["Architect / Tech Lead"],
  },
  {
    id: "0.3",
    name: "State Initialization",
    condition: {
      en: "All profiles",
      th: "ทุก profile",
    },
    documents: ["aidlc-state.md", "audit/<host>-<clone>.md", "project-description.json"],
    lead: "orchestrator",
    support: "—",
    humanDuty: { en: "—", th: "—" },
    roles: [],
  },
];
