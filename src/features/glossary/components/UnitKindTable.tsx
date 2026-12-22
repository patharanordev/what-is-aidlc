import type { UnitKind } from "@/core/domain";
import styles from "./Glossary.module.css";

/** Table of unit kinds and how each changes the design stages. */
export function UnitKindTable({ kinds }: { kinds: readonly UnitKind[] }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Kind</th>
          <th>ความหมาย (ตีความ)</th>
          <th>ผลต่อ design stage</th>
        </tr>
      </thead>
      <tbody>
        {kinds.map((kind) => (
          <tr key={kind.key}>
            <td>
              <code>{kind.key}</code>
            </td>
            <td>{kind.meaning}</td>
            <td>{kind.effect}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
