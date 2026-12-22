import type { SharedDocumentProps } from "@/core/domain";

/** Files shared across stages. */
export const sharedDocuments: readonly SharedDocumentProps[] = [
  {
    path: "aidlc-state.md",
    scope: "record",
    purpose: "สถานะ workflow และ stage ที่เสร็จ ใช้ resume",
  },
  {
    path: "project-description.json",
    scope: "record",
    purpose: "request ต้นฉบับคำต่อคำ",
  },
  {
    path: "audit/<host>-<clone>.md",
    scope: "record",
    purpose: "input คน คำตอบ AI approval พร้อม timestamp",
  },
  {
    path: "<stage>/reviews/review-NN.md",
    scope: "ทุก stage",
    purpose: "ผล review แต่ละรอบ",
  },
  {
    path: "<stage>/memory.md",
    scope: "ทุก stage",
    purpose: "สิ่งที่เรียนรู้ใน stage (learnings) ห้ามแก้มือ",
  },
  {
    path: "verification/phase-check-*.md",
    scope: "record",
    purpose: "ผล verification gate",
  },
  {
    path: "knowledge/, memory/team.md, memory/project.md",
    scope: "space",
    purpose: "ความรู้ทีม practice และ rule ที่เรียนมา",
  },
  {
    path: "codekb/<repo>/",
    scope: "space",
    purpose: "ผล reverse engineering ของแต่ละ repo",
  },
];
