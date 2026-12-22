import type { SharedDocumentProps } from "@/core/domain";

/** Files shared across stages. */
export const sharedDocuments: readonly SharedDocumentProps[] = [
  {
    path: "aidlc-state.md",
    scope: { en: "record", th: "record" },
    purpose: {
      en: "Workflow state and finished stages; used to resume",
      th: "สถานะ workflow และ stage ที่เสร็จ ใช้ resume",
    },
  },
  {
    path: "project-description.json",
    scope: { en: "record", th: "record" },
    purpose: {
      en: "The original request, verbatim",
      th: "request ต้นฉบับคำต่อคำ",
    },
  },
  {
    path: "audit/<host>-<clone>.md",
    scope: { en: "record", th: "record" },
    purpose: {
      en: "Human input, AI answers and approvals with timestamps",
      th: "input คน คำตอบ AI approval พร้อม timestamp",
    },
  },
  {
    path: "<stage>/reviews/review-NN.md",
    scope: {
      en: "Every stage",
      th: "ทุก stage",
    },
    purpose: {
      en: "Each review round",
      th: "ผล review แต่ละรอบ",
    },
  },
  {
    path: "<stage>/memory.md",
    scope: {
      en: "Every stage",
      th: "ทุก stage",
    },
    purpose: {
      en: "What was learned in the stage (learnings); never edit by hand",
      th: "สิ่งที่เรียนรู้ใน stage (learnings) ห้ามแก้มือ",
    },
  },
  {
    path: "verification/phase-check-*.md",
    scope: { en: "record", th: "record" },
    purpose: {
      en: "Verification gate results",
      th: "ผล verification gate",
    },
  },
  {
    path: "knowledge/, memory/team.md, memory/project.md",
    scope: { en: "space", th: "space" },
    purpose: {
      en: "Team knowledge, practices and learned rules",
      th: "ความรู้ทีม practice และ rule ที่เรียนมา",
    },
  },
  {
    path: "codekb/<repo>/",
    scope: { en: "space", th: "space" },
    purpose: {
      en: "Reverse engineering output per repo",
      th: "ผล reverse engineering ของแต่ละ repo",
    },
  },
];
