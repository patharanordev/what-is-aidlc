"use client";

import { useEffect } from "react";
import type { DocumentSample } from "@/core/domain";
import { X } from "lucide-react";
import { useI18n } from "@/shared/i18n";
import { Button } from "@/shared/ui/shadcn";
import { SampleView } from "./SampleView";
import styles from "./Samples.module.css";

interface SampleDrawerProps {
  sample: DocumentSample;
  onClose: () => void;
}

/** Desktop column that slides in beside the detail panel; the page makes room instead of being covered. */
export function SampleDrawer({ sample, onClose }: SampleDrawerProps) {
  const { t } = useI18n();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <aside className={styles.drawer} aria-label={t.samples.label}>
      <Button variant="outline" size="sm" className={styles.close} onClick={onClose}>
        <X /> {t.samples.close}
      </Button>
      {/* key resets the chosen tab when another document is opened */}
      <SampleView key={sample.documents[0]} sample={sample} />
    </aside>
  );
}
