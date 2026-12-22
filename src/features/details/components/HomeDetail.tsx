import type { SharedDocument } from "@/core/domain";
import styles from "./Detail.module.css";

/** Usage guide and the files shared across all stages. */
export function HomeDetail({ sharedDocuments }: { sharedDocuments: readonly SharedDocument[] }) {
  return (
    <>
      <h3 className={styles.title}>วิธีใช้</h3>
      <ul className={styles.list}>
        <li>คลิก <b>แนวคิดหลัก</b> (Intent, Unit, Bolt, unit kinds) เพื่อดูความหมาย</li>
        <li>คลิก <b>stage</b> เพื่อดูเงื่อนไข เอกสาร agent และคนที่เกี่ยวข้อง</li>
        <li>เลือก <b>profile</b> เพื่อดูว่า case นั้นรัน stage ไหน และได้เอกสารอะไร</li>
        <li>เลือก <b>role</b> (หลายอันได้) เพื่อดูว่าคนนั้นต้องเข้า stage ไหน</li>
        <li>พิมพ์ชื่อ <b>เอกสาร</b> เพื่อหาว่า stage ไหนสร้าง</li>
        <li>คลิก <b>เคสผิดพลาด</b> เพื่อดูทางย้อนกลับ</li>
      </ul>
      <h4 className={styles.section}>เอกสารที่ใช้ร่วมทุก stage</h4>
      <ul className={styles.list}>
        {sharedDocuments.map((doc) => (
          <li key={doc.path}>
            <code>{doc.path}</code> <span className={styles.muted}>({doc.scope})</span> {doc.purpose}
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        ไฟล์อยู่ใต้ <code>aidlc/spaces/&lt;space&gt;/intents/&lt;YYMMDD&gt;-&lt;label&gt;/</code> · code อยู่ใน repo ของโปรเจกต์
      </p>
    </>
  );
}
