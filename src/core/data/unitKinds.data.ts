import type { UnitKindProps } from "@/core/domain";

/** Unit kinds; meanings are our reading since the docs do not define them. */
export const unitKinds: readonly UnitKindProps[] = [
  {
    key: "service",
    meaning: "backend ที่รันจริง",
    effect: "ได้ NFR ครบที่สุด: scalability, reliability, observability และ performance",
  },
  {
    key: "ui",
    meaning: "frontend / หน้าจอ",
    effect: "3.1 ไม่มี entities.md, rules.md แต่ได้ frontend-components.md · มี performance NFR",
  },
  {
    key: "spec",
    meaning: "API contract หรือ schema",
    effect: "3.3 ไม่มี logical-components.md · 3.4 ไม่ได้ไฟล์ infrastructure เลย",
  },
  {
    key: "library",
    meaning: "โค้ดที่แชร์ใช้ร่วมกัน",
    effect: "3.4 ได้แค่ cicd-pipeline.md กับ traceability.json",
  },
  {
    key: "packaging",
    meaning: "build หรือ deploy artifact เช่น helm chart",
    effect: "3.1 ไม่ได้ไฟล์ functional design เลย · 3.3 ไม่มี logical-components.md",
  },
];
