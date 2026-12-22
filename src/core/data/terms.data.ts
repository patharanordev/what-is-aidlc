import type { TermProps } from "@/core/domain";

/** Core concepts shown in the concept bar. Bolt and Method cover whitepaper vs v2 differences. */
export const terms: readonly TermProps[] = [
  {
    key: "intent",
    title: { en: "Intent", th: "Intent" },
    summary: { en: "Business goal ≈ Epic/Feature", th: "เป้าหมายระดับธุรกิจ ≈ Epic/Feature" },
    paragraphs: [
      {
        en: "A high-level statement of what to achieve: a business goal, a feature or a technical outcome. It is where the AI starts decomposing work, like an Epic or Feature.",
        th: "เป้าหมายใหญ่ที่ต้องการให้สำเร็จ เช่น เป้าธุรกิจ feature หรือผลลัพธ์ทางเทคนิค เป็นจุดเริ่มที่ AI ใช้แตกงาน เทียบได้กับ Epic หรือ Feature เดิม",
      },
      {
        en: "In v2 one intent = one record folder intents/<YYMMDD>-<label>/ and one workflow from phase 0 to the end.",
        th: "ใน v2 หนึ่ง intent = หนึ่ง record folder intents/<YYMMDD>-<label>/ และหนึ่ง workflow ตั้งแต่ phase 0 ถึงจบ",
      },
    ],
    documents: ["intent-statement.md", "intent-backlog.md", "project-description.json"],
    stageIds: ["1.1", "1.4"],
  },
  {
    key: "unit",
    title: { en: "Unit (unit of work)", th: "Unit (unit of work)" },
    summary: { en: "Self-contained piece ≈ Subdomain/Epic", th: "ชิ้นงานจบในตัว ≈ Subdomain/Epic" },
    paragraphs: [
      {
        en: "A cohesive, self-contained piece of work derived from the intent that delivers measurable value, like a DDD subdomain or a Scrum epic. It can be deployed on its own.",
        th: "ชิ้นงานที่แยกจาก Intent เนื้อในเกาะกลุ่มกัน จบในตัวเอง และส่งมอบคุณค่าที่วัดผลได้ เทียบได้กับ Subdomain ใน DDD หรือ Epic ใน Scrum และ deploy แยกกันได้",
      },
      {
        en: "Units are loosely coupled, so they can be built in parallel. A unit holds several user stories, and Construction stages 3.1–3.5 repeat for each unit.",
        th: "unit ผูกกันแบบหลวม ๆ จึงพัฒนาคู่ขนานได้ ภายใน unit มี user stories หลายตัว และ Construction stage 3.1–3.5 วนซ้ำทีละ unit",
      },
      {
        en: "The v2 glossary calls a unit the \"WHAT\"; one or more units form a bolt's scope. The whitepaper instead builds one unit through several bolts (see Bolt).",
        th: "glossary ของ v2 เรียก unit ว่า \"WHAT\" และ unit หนึ่งหรือหลายตัวเป็น scope ของ bolt ส่วน whitepaper ให้ unit ทำผ่าน bolt หลายรอบ (ดู Bolt)",
      },
    ],
    documents: ["unit-of-work.md", "unit-of-work-dependency.md", "unit-of-work-story-map.md"],
    stageIds: ["2.7"],
    showUnitKinds: true,
  },
  {
    key: "story",
    title: { en: "User story", th: "User story" },
    summary: { en: "User-visible behavior inside a unit", th: "พฤติกรรมที่ user ได้ อยู่ภายใน unit" },
    paragraphs: [
      {
        en: "A requirement from the user's point of view, written in 2.4 with acceptance criteria; 2.7 then maps each story to a unit.",
        th: "หน่วยความต้องการจากมุม user เขียนใน 2.4 พร้อม acceptance criteria แล้ว 2.7 ผูกแต่ละ story เข้ากับ unit",
      },
      {
        en: "Inception's phase boundary verification checks every story has a unit, and traceability.json from 3.5 traces code and tests back to stories.",
        th: "Phase boundary verification ของ Inception ตรวจว่าทุก story มี unit รองรับ และ traceability.json ใน 3.5 ไล่ย้อนจาก code/test กลับมาที่ story ได้",
      },
    ],
    documents: ["stories.md", "unit-of-work-story-map.md", "traceability.json"],
    stageIds: ["2.4", "2.7"],
  },
  {
    key: "bolt",
    title: { en: "Bolt", th: "Bolt" },
    summary: { en: "Delivery cycle instead of a sprint (hours–days)", th: "รอบส่งมอบแทน Sprint (ชั่วโมง–วัน)" },
    paragraphs: [
      {
        en: "Bolt has two meanings. This app uses the v2 meaning because every document here follows v2.",
        th: "Bolt มีสองความหมาย app นี้ใช้ความหมายของ v2 เพราะเอกสารทุกตัวอิง v2",
      },
    ],
    bullets: {
      heading: { en: "Two meanings", th: "สองความหมาย" },
      items: [
        {
          en: "Whitepaper: the smallest iteration, inside a unit · one unit can take several bolts, in parallel or in sequence · measured in hours or days",
          th: "Whitepaper: รอบที่เล็กที่สุด อยู่ภายใน unit · unit หนึ่งทำผ่าน bolt ได้หลายรอบ ขนานหรือต่อกัน · วัดเป็นชั่วโมงหรือวัน",
        },
        {
          en: "v2 tooling: a delivery slice over one or more dependent units, with a Definition of Done and an owner · the actual run order comes from the dependency DAG",
          th: "เครื่องมือ v2: ชิ้นส่งมอบที่ครอบ unit ที่พึ่งพากันตั้งแต่หนึ่งตัว มี Definition of Done และเจ้าของ · ลำดับรันจริงมาจาก dependency DAG",
        },
      ],
    },
    documents: ["bolt-plan.md", "team-allocation.md", "risk-and-sequencing-rationale.md"],
    stageIds: ["2.9"],
  },
  {
    key: "dag",
    title: { en: "Dependency DAG", th: "Dependency DAG" },
    summary: { en: "Unit order and parallelism", th: "ลำดับและการรันคู่ขนานของ unit" },
    paragraphs: [
      {
        en: "The graph in unit-of-work-dependency.md says which unit must finish first; the engine uses it to set the real run order in Construction.",
        th: "กราฟใน unit-of-work-dependency.md บอกว่า unit ไหนต้องเสร็จก่อน engine ใช้กราฟนี้กำหนดลำดับการรันจริงใน Construction",
      },
      {
        en: "By default units run one at a time; running several in parallel (swarm) is an explicit choice.",
        th: "ค่าเริ่มต้นทำทีละ unit ถ้าจะรันหลาย unit คู่ขนาน (swarm) ต้องเลือกเอง",
      },
    ],
    stageIds: ["2.7", "3.5"],
  },
  {
    key: "skeleton",
    title: { en: "Skeleton unit", th: "Skeleton unit" },
    summary: { en: "First unit must pass end-to-end", th: "unit แรก ต้องผ่าน end-to-end ก่อน" },
    paragraphs: [
      {
        en: "With skeleton on, the first unit in the DAG is the smallest working integrated slice. It must pass a real end-to-end check and be approved before later units start.",
        th: "ถ้าเปิด skeleton ไว้ unit แรกใน DAG คือชิ้นที่เล็กที่สุดที่เชื่อมต่อครบและรันได้ ต้องผ่าน end-to-end check จริง และคนต้อง approve ก่อนเริ่ม unit ถัดไป",
      },
      {
        en: "Continue automatically cannot skip the skeleton approval.",
        th: "Continue automatically ข้าม skeleton approval ไม่ได้",
      },
    ],
    stageIds: ["3.5"],
  },
  {
    key: "kinds",
    title: { en: "Unit kinds", th: "Unit kinds" },
    summary: { en: "service · ui · spec · library · packaging", th: "service · ui · spec · library · packaging" },
    paragraphs: [
      {
        en: "A unit's kind decides which design stages 3.1–3.4 run and which files it gets. A unit without a kind gets every stage.",
        th: "ชนิดของ unit กำหนดว่า design stage 3.1–3.4 ไหนรัน และได้ไฟล์อะไร unit ที่ไม่ใส่ kind ได้ครบทุก stage",
      },
      {
        en: "The Construction reference names some files (frontend-components.md, logical-components.md) that the Artifacts reference does not; the docs are not fully consistent yet.",
        th: "หน้า Construction reference ระบุไฟล์บางตัวที่ไม่มีในหน้า Artifacts reference docs ยังไม่ตรงกันทุกหน้า",
      },
    ],
    stageIds: ["3.1", "3.2", "3.3", "3.4"],
    showUnitKinds: true,
  },
  {
    key: "method",
    title: { en: "Method vs v2", th: "Method vs v2" },
    summary: { en: "Whitepaper: 3 phases · v2 tooling: 5 phases", th: "whitepaper 3 phase · เครื่องมือ v2 5 phase" },
    paragraphs: [
      {
        en: "The whitepaper (AI-DLC Method Definition) has 3 phases: Inception, Construction and Operations. The AI proposes a Level 1 Plan first, then humans validate it.",
        th: "Whitepaper (AI-DLC Method Definition) มี 3 phase: Inception, Construction, Operations และให้ AI เสนอ Level 1 Plan ก่อนให้คน validate",
      },
      {
        en: "The v2 tooling (awslabs/aidlc-workflows) adds Initialization and Ideation: 33 stages (30 without phase 0) and 11 profiles. Some docs pages still say 32 stages.",
        th: "เครื่องมือ v2 (awslabs/aidlc-workflows) เพิ่ม Initialization กับ Ideation รวม 33 stage (30 เมื่อไม่นับ phase 0) และ 11 profile บางหน้าของ docs ยังเขียนว่า 32 stage",
      },
    ],
    bullets: {
      heading: { en: "Differences", th: "จุดที่ต่างกัน" },
      items: [
        { en: "Bolt: inside a unit (whitepaper) · spans units (v2)", th: "Bolt: whitepaper อยู่ใน unit · v2 ครอบ unit" },
        {
          en: "Mob: a human ritual (whitepaper) · several agents (v2, only 2.4); use the Workshop profile for group sessions",
          th: "Mob: whitepaper คือพิธีกรรมของคน · v2 คือ agent หลายตัว (มีแค่ 2.4) ใช้ Workshop profile สำหรับ session กลุ่ม",
        },
        {
          en: "Brownfield: code lifted into static/dynamic models during Construction (whitepaper) · done in 2.1 (v2)",
          th: "Brownfield: whitepaper ยกโค้ดเป็น static/dynamic model ตอน Construction · v2 ทำใน 2.1",
        },
        {
          en: "Inception output: PRFAQ and measurement criteria (whitepaper) · no dedicated files (v2)",
          th: "Inception output: whitepaper มี PRFAQ และ measurement criteria · v2 ไม่มีไฟล์เฉพาะ",
        },
        {
          en: "Roles: as few as possible, PO + Developer at the core (whitepaper) · v2 collaborator agents are on by default only for enterprise",
          th: "Roles: whitepaper ให้มี role น้อยที่สุด (PO + Developer เป็นแกน) · collaborator agent ของ v2 เปิดเฉพาะ enterprise",
        },
      ],
    },
    stageIds: ["1.1", "2.1", "2.4"],
  },
  {
    key: "example",
    title: { en: "Example", th: "ตัวอย่าง" },
    summary: { en: "Notification feature (made up)", th: "intent ระบบแจ้งเตือน (สมมติ)" },
    paragraphs: [
      {
        en: "Intent \"add notifications\" splits into units: notification-api (spec), notification-service (service), settings-page (ui), notify-client (library), helm-chart (packaging).",
        th: "intent \"เพิ่มระบบแจ้งเตือน\" แตกเป็น unit: notification-api (spec), notification-service (service), settings-page (ui), notify-client (library), helm-chart (packaging)",
      },
      { en: "DAG: the spec must finish before the service and the UI.", th: "DAG: spec ต้องเสร็จก่อน service และ ui" },
      {
        en: "v2 style: the first bolt may combine spec and service to prove notifications really send (the skeleton).",
        th: "แบบ v2: bolt แรกอาจรวม spec กับ service เพื่อพิสูจน์ว่าส่งแจ้งเตือนได้จริง (skeleton)",
      },
      {
        en: "Whitepaper style: notification-service is built through 2 bolts, e.g. bolt 1 sends email, bolt 2 adds push.",
        th: "แบบ whitepaper: notification-service ทำผ่าน 2 bolt เช่น bolt 1 ส่ง email, bolt 2 เพิ่ม push",
      },
    ],
    stageIds: ["2.7", "2.9"],
  },
];
