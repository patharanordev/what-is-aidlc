import type { UnitKind } from "@/core/domain";
import { useI18n } from "@/shared/i18n";
import styles from "./Glossary.module.css";

/** Table of unit kinds and how each changes the design stages. */
export function UnitKindTable({ kinds }: { kinds: readonly UnitKind[] }) {
  const { t, text } = useI18n();
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>{t.unitKinds.kind}</th>
          <th>{t.unitKinds.meaning}</th>
          <th>{t.unitKinds.effect}</th>
        </tr>
      </thead>
      <tbody>
        {kinds.map((kind) => (
          <tr key={kind.key}>
            <td>
              <code>{kind.key}</code>
            </td>
            <td>{text(kind.meaning)}</td>
            <td>{text(kind.effect)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
