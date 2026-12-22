import type { StageProps } from "@/core/domain";

/** Phase 3 stages. */
export const constructionStages: readonly StageProps[] = [
  {
    id: "3.1",
    name: "Functional Design",
    condition: {
      en: "feature, enterprise, mvp, refactor, classic, workshop · per unit",
      th: "feature, enterprise, mvp, refactor, classic, workshop · ต่อ unit",
    },
    documents: ["entities.md", "rules.md", "functional-spec.md"],
    lead: "architect",
    support: "developer",
    humanDuty: {
      en: "Tech Lead and a business representative confirm entities and business rules",
      th: "Tech Lead กับตัวแทน business ยืนยัน entity และ business rule",
    },
    roles: ["Architect / Tech Lead", "PO"],
  },
  {
    id: "3.2",
    name: "NFR Requirements",
    condition: {
      en: "feature, enterprise, mvp, infra, security-patch, classic, workshop · per unit",
      th: "feature, enterprise, mvp, infra, security-patch, classic, workshop · ต่อ unit",
    },
    documents: ["security-requirements.md", "performance-requirements.md", "observability-requirements.md"],
    lead: "architect",
    support: "devsecops, compliance, quality",
    humanDuty: {
      en: "Security, Compliance and QA set the NFR numbers, e.g. latency and availability",
      th: "Security, Compliance และ QA กำหนดตัวเลข NFR เช่น latency, availability",
    },
    roles: ["Security", "Compliance", "QA"],
    note: {
      en: "observability-requirements.md is for service units only",
      th: "observability-requirements.md มีเฉพาะ service unit",
    },
  },
  {
    id: "3.3",
    name: "NFR Design",
    condition: {
      en: "feature, enterprise, mvp, infra, classic, workshop · per unit",
      th: "feature, enterprise, mvp, infra, classic, workshop · ต่อ unit",
    },
    documents: ["security-design.md", "performance-design.md", "observability-design.md"],
    lead: "architect",
    support: "aws-platform",
    humanDuty: {
      en: "Architect and Platform approve how the NFRs will be met",
      th: "Architect กับ Platform approve วิธีทำให้ได้ NFR",
    },
    roles: ["Architect / Tech Lead", "Platform"],
    note: {
      en: "observability-design.md is for service units only",
      th: "observability-design.md มีเฉพาะ service unit",
    },
  },
  {
    id: "3.4",
    name: "Infrastructure Design",
    condition: {
      en: "feature, enterprise, mvp, infra, classic, workshop · per unit",
      th: "feature, enterprise, mvp, infra, classic, workshop · ต่อ unit",
    },
    documents: ["infrastructure-specification.md", "monitoring-design.md", "cicd-pipeline.md"],
    lead: "aws-platform",
    support: "devsecops, compliance",
    humanDuty: {
      en: "Platform, Security and Compliance approve the infrastructure and IaC design",
      th: "Platform, Security และ Compliance approve infra และ IaC design",
    },
    roles: ["Platform", "Security", "Compliance"],
  },
  {
    id: "3.5",
    name: "Code Generation",
    condition: {
      en: "All profiles · per unit",
      th: "ทุก profile · ต่อ unit",
    },
    documents: ["code-generation-plan.md", "code-generation-questions.md", "unit-test-instructions.md", "code-summary.md", "traceability.json", "source-manifest.json"],
    lead: "developer",
    support: "—",
    humanDuty: {
      en: "Dev approves the code-generation plan before the AI writes code, answers its questions, then reviews and merges the PR",
      th: "Dev approve code-generation plan ก่อน AI เขียน code ตอบคำถาม แล้ว review และ merge PR",
    },
    roles: ["Dev"],
    note: {
      en: "The first unit is the skeleton: it must pass a real end-to-end check and be approved before the next unit · a failure stops Construction · The code itself goes to the project repo, not the record",
      th: "unit แรกเป็น skeleton ต้องผ่าน end-to-end และคน approve ก่อนทำ unit ต่อไป · พังแล้วหยุด Construction · ตัว code อยู่ใน repo ของโปรเจกต์ ไม่อยู่ใน record",
    },
  },
  {
    id: "3.6",
    name: "Build and Test",
    condition: {
      en: "All profiles · once, after every unit",
      th: "ทุก profile · ครั้งเดียวหลังครบทุก unit",
    },
    documents: ["build-instructions.md", "test-results.md"],
    lead: "quality",
    support: "devsecops",
    humanDuty: {
      en: "QA checks that tests cover the acceptance criteria and really pass",
      th: "QA ตรวจว่า test ครอบ acceptance criteria และผ่านจริง",
    },
    roles: ["QA"],
    note: {
      en: "fail → stops after a fix attempt · with continue automatically it loops back to 3.5 up to 3 times",
      th: "fail → หยุดหลังลองแก้ · ถ้าเปิด continue automatically จะวนกลับ 3.5 ไม่เกิน 3 รอบ",
    },
  },
  {
    id: "3.7",
    name: "CI Pipeline",
    condition: {
      en: "feature, enterprise, mvp, infra, workshop · once",
      th: "feature, enterprise, mvp, infra, workshop · ครั้งเดียว",
    },
    documents: ["ci-config.md", "quality-gates.md"],
    lead: "pipeline-deploy",
    support: "—",
    humanDuty: {
      en: "DevOps approves CI and the quality gates",
      th: "DevOps approve CI และ quality gate",
    },
    roles: ["DevOps"],
    note: {
      en: "Followed by Verification Gate 3",
      th: "ตามด้วย Verification Gate 3",
    },
  },
];
