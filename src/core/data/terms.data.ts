import type { TermProps } from "@/core/domain";

/** Core concepts shown in the concept bar. Bolt and Method cover whitepaper vs v2 differences. */
export const terms: readonly TermProps[] = [
  {
    key: "intent",
    title: "Intent",
    summary: "เป้าหมายระดับธุรกิจ ≈ Epic/Feature",
    paragraphs: [
      "เป้าหมายใหญ่ที่ต้องการให้สำเร็จ เช่น เป้าธุรกิจ feature หรือผลลัพธ์ทางเทคนิค เป็นจุดเริ่มที่ AI ใช้แตกงาน เทียบได้กับ Epic หรือ Feature เดิม",
      "ใน v2 หนึ่ง intent = หนึ่ง record folder intents/<YYMMDD>-<label>/ และหนึ่ง workflow ตั้งแต่ phase 0 ถึงจบ",
    ],
    documents: ["intent-statement.md", "intent-backlog.md", "project-description.json"],
    stageIds: ["1.1", "1.4"],
  },
  {
    key: "unit",
    title: "Unit (unit of work)",
    summary: "ชิ้นงานจบในตัว ≈ Subdomain/Epic",
    paragraphs: [
      "ชิ้นงานที่แยกจาก Intent เนื้อในเกาะกลุ่มกัน จบในตัวเอง และส่งมอบคุณค่าที่วัดผลได้ เทียบได้กับ Subdomain ใน DDD หรือ Epic ใน Scrum และ deploy แยกกันได้",
      "unit ผูกกันแบบหลวม ๆ จึงพัฒนาคู่ขนานได้ ภายใน unit มี user stories หลายตัว และ Construction stage 3.1–3.5 วนซ้ำทีละ unit",
      "glossary ของ v2 เรียก unit ว่า \"WHAT\" และ unit หนึ่งหรือหลายตัวเป็น scope ของ bolt ส่วน whitepaper ให้ unit ทำผ่าน bolt หลายรอบ (ดู Bolt)",
    ],
    documents: ["unit-of-work.md", "unit-of-work-dependency.md", "unit-of-work-story-map.md"],
    stageIds: ["2.7"],
    showUnitKinds: true,
  },
  {
    key: "story",
    title: "User story",
    summary: "พฤติกรรมที่ user ได้ อยู่ภายใน unit",
    paragraphs: [
      "หน่วยความต้องการจากมุม user เขียนใน 2.4 พร้อม acceptance criteria แล้ว 2.7 ผูกแต่ละ story เข้ากับ unit",
      "Phase boundary verification ของ Inception ตรวจว่าทุก story มี unit รองรับ และ traceability.json ใน 3.5 ไล่ย้อนจาก code/test กลับมาที่ story ได้",
    ],
    documents: ["stories.md", "unit-of-work-story-map.md", "traceability.json"],
    stageIds: ["2.4", "2.7"],
  },
  {
    key: "bolt",
    title: "Bolt",
    summary: "รอบส่งมอบแทน Sprint (ชั่วโมง–วัน)",
    paragraphs: ["Bolt มีสองความหมาย app นี้ใช้ความหมายของ v2 เพราะเอกสารทุกตัวอิง v2"],
    bullets: {
      heading: "สองความหมาย",
      items: [
        "Whitepaper: รอบที่เล็กที่สุด อยู่ภายใน unit · unit หนึ่งทำผ่าน bolt ได้หลายรอบ ขนานหรือต่อกัน · วัดเป็นชั่วโมงหรือวัน",
        "เครื่องมือ v2: ชิ้นส่งมอบที่ครอบ unit ที่พึ่งพากันตั้งแต่หนึ่งตัว มี Definition of Done และเจ้าของ · ลำดับรันจริงมาจาก dependency DAG",
      ],
    },
    documents: ["bolt-plan.md", "team-allocation.md", "risk-and-sequencing-rationale.md"],
    stageIds: ["2.9"],
  },
  {
    key: "dag",
    title: "Dependency DAG",
    summary: "ลำดับและการรันคู่ขนานของ unit",
    paragraphs: [
      "กราฟใน unit-of-work-dependency.md บอกว่า unit ไหนต้องเสร็จก่อน engine ใช้กราฟนี้กำหนดลำดับการรันจริงใน Construction",
      "ค่าเริ่มต้นทำทีละ unit ถ้าจะรันหลาย unit คู่ขนาน (swarm) ต้องเลือกเอง",
    ],
    stageIds: ["2.7", "3.5"],
  },
  {
    key: "skeleton",
    title: "Skeleton unit",
    summary: "unit แรก ต้องผ่าน end-to-end ก่อน",
    paragraphs: [
      "ถ้าเปิด skeleton ไว้ unit แรกใน DAG คือชิ้นที่เล็กที่สุดที่เชื่อมต่อครบและรันได้ ต้องผ่าน end-to-end check จริง และคนต้อง approve ก่อนเริ่ม unit ถัดไป",
      "Continue automatically ข้าม skeleton approval ไม่ได้",
    ],
    stageIds: ["3.5"],
  },
  {
    key: "kinds",
    title: "Unit kinds",
    summary: "service · ui · spec · library · packaging",
    paragraphs: [
      "ชนิดของ unit กำหนดว่า design stage 3.1–3.4 ไหนรัน และได้ไฟล์อะไร unit ที่ไม่ใส่ kind ได้ครบทุก stage",
      "หน้า Construction reference ระบุไฟล์บางตัวที่ไม่มีในหน้า Artifacts reference docs ยังไม่ตรงกันทุกหน้า",
    ],
    stageIds: ["3.1", "3.2", "3.3", "3.4"],
    showUnitKinds: true,
  },
  {
    key: "method",
    title: "Method vs v2",
    summary: "whitepaper 3 phase · เครื่องมือ v2 5 phase",
    paragraphs: [
      "Whitepaper (AI-DLC Method Definition) มี 3 phase: Inception, Construction, Operations และให้ AI เสนอ Level 1 Plan ก่อนให้คน validate",
      "เครื่องมือ v2 (awslabs/aidlc-workflows) เพิ่ม Initialization กับ Ideation รวม 33 stage (30 เมื่อไม่นับ phase 0) และ 11 profile",
    ],
    bullets: {
      heading: "จุดที่ต่างกัน",
      items: [
        "Bolt: whitepaper อยู่ใน unit · v2 ครอบ unit",
        "Mob: whitepaper คือพิธีกรรมของคน · v2 คือ agent หลายตัว (มีแค่ 2.4) ใช้ Workshop profile สำหรับ session กลุ่ม",
        "Brownfield: whitepaper ยกโค้ดเป็น static/dynamic model ตอน Construction · v2 ทำใน 2.1",
        "Inception output: whitepaper มี PRFAQ และ measurement criteria · v2 ไม่มีไฟล์เฉพาะ",
        "Roles: whitepaper ให้มี role น้อยที่สุด (PO + Developer เป็นแกน) · collaborator agent ของ v2 เปิดเฉพาะ enterprise",
      ],
    },
    stageIds: ["1.1", "2.1", "2.4"],
  },
  {
    key: "example",
    title: "ตัวอย่าง",
    summary: "intent ระบบแจ้งเตือน (สมมติ)",
    paragraphs: [
      "intent \"เพิ่มระบบแจ้งเตือน\" แตกเป็น unit: notification-api (spec), notification-service (service), settings-page (ui), notify-client (library), helm-chart (packaging)",
      "DAG: spec ต้องเสร็จก่อน service และ ui",
      "แบบ v2: bolt แรกอาจรวม spec กับ service เพื่อพิสูจน์ว่าส่งแจ้งเตือนได้จริง (skeleton)",
      "แบบ whitepaper: notification-service ทำผ่าน 2 bolt เช่น bolt 1 ส่ง email, bolt 2 เพิ่ม push",
    ],
    stageIds: ["2.7", "2.9"],
  },
];
