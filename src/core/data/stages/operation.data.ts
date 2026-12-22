import type { StageProps } from "@/core/domain";

/** Phase 4 stages. */
export const operationStages: readonly StageProps[] = [
  {
    id: "4.1",
    name: "Deployment Pipeline",
    condition: { en: "feature, enterprise, workshop, infra, bugfix, refactor, security-patch, express", th: "feature, enterprise, workshop, infra, bugfix, refactor, security-patch, express" },
    documents: ["cd-config.md", "deployment-strategy.md", "rollback-runbook.md"],
    lead: "pipeline-deploy",
    support: "—",
    humanDuty: {
      en: "DevOps or Release Engineer approves the deployment strategy and checks that rollback works",
      th: "DevOps หรือ Release Engineer approve วิธี deploy และทดสอบว่า rollback ทำได้จริง",
    },
    roles: ["DevOps"],
  },
  {
    id: "4.2",
    name: "Environment Provisioning",
    condition: { en: "feature, enterprise, workshop, infra", th: "feature, enterprise, workshop, infra" },
    documents: ["environment-inventory.md", "validation-report.md"],
    lead: "aws-platform",
    support: "devsecops, compliance",
    humanDuty: {
      en: "Platform, Security and Compliance approve the environment before it is applied",
      th: "Platform, Security และ Compliance approve environment ก่อน apply จริง",
    },
    roles: ["Platform", "Security", "Compliance"],
  },
  {
    id: "4.3",
    name: "Deployment Execution",
    condition: {
      en: "Same as 4.1",
      th: "เหมือน 4.1",
    },
    documents: ["deployment-log.md", "smoke-test-results.md"],
    lead: "pipeline-deploy",
    support: "developer",
    humanDuty: {
      en: "Release Manager or the change owner signs off before production · Dev on standby · smoke tests reviewed",
      th: "Release Manager หรือเจ้าของ change sign-off ก่อนขึ้น production · Dev standby · ตรวจ smoke test",
    },
    roles: ["DevOps", "Dev"],
  },
  {
    id: "4.4",
    name: "Observability Setup",
    condition: { en: "feature, enterprise, workshop, infra, express", th: "feature, enterprise, workshop, infra, express" },
    documents: ["dashboards.md", "alarms.md", "slo-config.md"],
    lead: "operations",
    support: "—",
    humanDuty: {
      en: "SRE sets SLOs and alarm thresholds",
      th: "SRE กำหนด SLO และ threshold ของ alarm",
    },
    roles: ["SRE"],
  },
  {
    id: "4.5",
    name: "Incident Response",
    condition: { en: "feature, enterprise, workshop", th: "feature, enterprise, workshop" },
    documents: ["runbooks.md", "incident-plan.md", "escalation-matrix.md"],
    lead: "operations",
    support: "—",
    humanDuty: {
      en: "SRE and on-call confirm the runbooks and escalation order",
      th: "SRE และ on-call ยืนยัน runbook และลำดับ escalation",
    },
    roles: ["SRE"],
  },
  {
    id: "4.6",
    name: "Performance Validation",
    condition: { en: "feature, enterprise, workshop", th: "feature, enterprise, workshop" },
    documents: ["load-test-plan.md", "nfr-validation-matrix.md"],
    lead: "quality",
    support: "—",
    humanDuty: {
      en: "QA or a Performance Engineer confirms the NFRs set in 3.2 are met",
      th: "QA หรือ Performance Engineer ยืนยันว่าผ่าน NFR ที่ตั้งไว้ใน 3.2",
    },
    roles: ["QA"],
  },
  {
    id: "4.7",
    name: "Feedback & Optimization",
    condition: { en: "feature, enterprise, workshop", th: "feature, enterprise, workshop" },
    documents: ["slo-report.md", "cost-analysis.md", "feedback-loop.md"],
    lead: "operations",
    support: "aws-platform",
    humanDuty: {
      en: "PO and SRE compare real results with the intent and decide to close or open a new intent",
      th: "PO กับ SRE ดูผลจริงเทียบ intent แล้วตัดสินว่าจะปิดงานหรือเปิด intent ใหม่",
    },
    roles: ["PO", "SRE"],
    note: {
      en: "Final stage: approving it ends the workflow",
      th: "stage สุดท้าย approve แล้ว workflow จบ",
    },
  },
];
