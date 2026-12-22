import type { ProfileProps } from "@/core/domain";

/** The 11 workflow profiles and the stages each runs (phase 0 is implied). */
export const profiles: readonly ProfileProps[] = [
  {
    key: "feature",
    command: "/aidlc feature",
    useWhen: {
      en: "Real features going to production",
      th: "feature จริงที่ขึ้น production",
    },
    depth: "Standard / Standard",
    avoidWhen: { en: "—", th: "—" },
    stageIds: ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7", "2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7"],
  },
  {
    key: "enterprise",
    command: "/aidlc enterprise",
    useWhen: {
      en: "Regulated or high-risk work that needs an audit trail",
      th: "งาน regulated, ความเสี่ยงสูง, ต้องมี audit",
    },
    depth: "Comprehensive / Comprehensive",
    avoidWhen: { en: "—", th: "—" },
    stageIds: ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7", "2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7"],
  },
  {
    key: "mvp",
    command: "/aidlc mvp",
    useWhen: {
      en: "The first production-ready product increment",
      th: "product increment แรกที่ใช้งานจริง",
    },
    depth: "Standard / Standard",
    avoidWhen: {
      en: "Full operations are needed (use feature)",
      th: "ต้องมี operation เต็มรูปแบบ (ใช้ feature)",
    },
    stageIds: ["1.1", "1.3", "1.4", "1.6", "2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7"],
  },
  {
    key: "classic",
    command: "/aidlc classic",
    useWhen: {
      en: "v1 style: approve every Inception stage and every unit",
      th: "สไตล์ v1: approve ทุก stage ของ Inception และทุก unit",
    },
    depth: "Standard / Standard",
    avoidWhen: {
      en: "The problem is still unclear and needs discovery",
      th: "ปัญหายังไม่ชัด ต้องทำ discovery",
    },
    stageIds: ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "3.1", "3.2", "3.3", "3.4", "3.5", "3.6"],
  },
  {
    key: "workshop",
    command: "/aidlc workshop",
    useWhen: {
      en: "A lab or group session with a facilitator",
      th: "lab หรือ session กลุ่มที่มี facilitator",
    },
    depth: "Standard / Minimal",
    avoidWhen: { en: "—", th: "—" },
    stageIds: ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7"],
  },
  {
    key: "infra",
    command: "/aidlc infra",
    useWhen: {
      en: "Environments, IaC, platform work, cost reduction",
      th: "environment, IaC, platform, ลด cost",
    },
    depth: "Standard / Standard",
    avoidWhen: { en: "—", th: "—" },
    stageIds: ["2.2", "2.3", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "4.1", "4.2", "4.3", "4.4"],
  },
  {
    key: "express",
    command: "/aidlc express",
    useWhen: {
      en: "Requirements are clear; you want code and tests as fast as possible",
      th: "requirement ชัดแล้ว อยากได้ code และ test เร็วที่สุด",
    },
    depth: "Minimal / Minimal",
    avoidWhen: {
      en: "Ambiguous, cross-team, regulated or architecture-heavy work",
      th: "งานกำกวม, ข้ามทีม, regulated, หนักเรื่อง architecture",
    },
    stageIds: ["2.1", "2.3", "3.5", "3.6", "4.1", "4.3", "4.4"],
  },
  {
    key: "refactor",
    command: "/aidlc refactor",
    useWhen: {
      en: "Restructuring internals without changing behavior",
      th: "ปรับโครงสร้างภายในโดยพฤติกรรมไม่เปลี่ยน",
    },
    depth: "Minimal / Minimal",
    avoidWhen: {
      en: "Users will see behavior change (use feature)",
      th: "user เห็นพฤติกรรมเปลี่ยน (ใช้ feature)",
    },
    stageIds: ["2.1", "2.3", "3.1", "3.5", "3.6", "4.1", "4.3"],
  },
  {
    key: "security-patch",
    command: "/aidlc security-patch",
    useWhen: {
      en: "A CVE or vulnerability with a narrow scope",
      th: "CVE หรือช่องโหว่ที่ scope แคบ",
    },
    depth: "Minimal / Minimal",
    avoidWhen: {
      en: "A program-wide security effort (use enterprise)",
      th: "งาน security ทั้งโปรแกรม (ใช้ enterprise)",
    },
    stageIds: ["2.1", "2.3", "3.2", "3.5", "3.6", "4.1", "4.3"],
  },
  {
    key: "bugfix",
    command: "/aidlc bugfix",
    useWhen: {
      en: "A known bug that needs a fix and a regression test",
      th: "bug ที่รู้แล้ว ต้องแก้และมี regression test",
    },
    depth: "Minimal / Minimal",
    avoidWhen: { en: "—", th: "—" },
    stageIds: ["2.1", "2.3", "3.5", "3.6", "4.1", "4.3"],
  },
  {
    key: "poc",
    command: "/aidlc poc",
    useWhen: {
      en: "Testing whether an approach works at all",
      th: "ทดสอบว่าแนวทางนี้ทำได้หรือไม่",
    },
    depth: "Minimal / Minimal",
    avoidWhen: {
      en: "You need production-ready work (a POC is only evidence for a decision)",
      th: "ต้องการงานพร้อม production (POC เป็นแค่หลักฐานประกอบการตัดสินใจ)",
    },
    stageIds: ["1.1", "2.1", "2.3", "3.5", "3.6"],
  },
];
