"use client";

import { useId } from "react";
import { Eye, X } from "lucide-react";
import { useI18n } from "@/shared/i18n";
import { Badge, Button } from "@/shared/ui/shadcn";
import { useSamples } from "../SampleContext";
import { SampleView } from "./SampleView";
import styles from "./Samples.module.css";

/** A document name; with a sample it becomes a button that opens it beside the panel (or under the name on phones). */
export function DocumentName({ name }: { name: string }) {
  const { t } = useI18n();
  const samples = useSamples();
  const id = useId();
  const sample = samples.find(name);
  if (!sample) return <code>{name}</code>;

  const open = samples.openName === name;
  return (
    <>
      <button
        type="button"
        className={styles.docButton}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={t.samples.open(name)}
        onClick={() => samples.open(name)}
      >
        <code>{name}</code>
        <Badge variant="accent" className="rounded-full px-1.5 py-0 text-[10.5px]">
          <Eye /> {t.samples.badge}
        </Badge>
      </button>
      {open && (
        <section id={id} className={styles.inline} aria-label={name}>
          <Button variant="outline" size="sm" className={styles.close} onClick={samples.close}>
            <X /> {t.samples.close}
          </Button>
          <SampleView sample={sample} />
        </section>
      )}
    </>
  );
}
