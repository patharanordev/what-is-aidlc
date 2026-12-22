import type { UnitKindProps } from "@/core/domain";

/** Unit kinds; meanings are our reading since the docs do not define them. */
export const unitKinds: readonly UnitKindProps[] = [
  {
    key: "service",
    meaning: {
      en: "A backend that actually runs",
      th: "backend ที่รันจริง",
    },
    effect: {
      en: "Gets the most NFRs: scalability, reliability, observability and performance",
      th: "ได้ NFR ครบที่สุด: scalability, reliability, observability และ performance",
    },
  },
  {
    key: "ui",
    meaning: {
      en: "Frontend / screens",
      th: "frontend / หน้าจอ",
    },
    effect: {
      en: "3.1 has no entities.md or rules.md but gets frontend-components.md · has performance NFRs",
      th: "3.1 ไม่มี entities.md, rules.md แต่ได้ frontend-components.md · มี performance NFR",
    },
  },
  {
    key: "spec",
    meaning: {
      en: "An API contract or schema",
      th: "API contract หรือ schema",
    },
    effect: {
      en: "3.3 has no logical-components.md · 3.4 produces no infrastructure files",
      th: "3.3 ไม่มี logical-components.md · 3.4 ไม่ได้ไฟล์ infrastructure เลย",
    },
  },
  {
    key: "library",
    meaning: {
      en: "Shared code",
      th: "โค้ดที่แชร์ใช้ร่วมกัน",
    },
    effect: {
      en: "3.4 produces only cicd-pipeline.md and traceability.json",
      th: "3.4 ได้แค่ cicd-pipeline.md กับ traceability.json",
    },
  },
  {
    key: "packaging",
    meaning: {
      en: "A build or deploy artifact, e.g. a Helm chart",
      th: "build หรือ deploy artifact เช่น helm chart",
    },
    effect: {
      en: "3.1 produces no functional design files · 3.3 has no logical-components.md",
      th: "3.1 ไม่ได้ไฟล์ functional design เลย · 3.3 ไม่มี logical-components.md",
    },
  },
];
