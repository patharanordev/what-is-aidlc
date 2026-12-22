import { Search } from "lucide-react";
import { useI18n } from "@/shared/i18n";
import { Input } from "@/shared/ui/shadcn";
import styles from "./FilterBar.module.css";

interface DocumentSearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

/** Free-text search over document file names. */
export function DocumentSearchBox({ value, onChange }: DocumentSearchBoxProps) {
  const { t } = useI18n();
  return (
    <div className={styles.row}>
      <label className={styles.label} htmlFor="document-search">
        {t.filters.search}
      </label>
      <div className="relative min-w-[200px] flex-1">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="document-search"
          type="search"
          className="h-8 pl-8"
          value={value}
          placeholder={t.filters.searchPlaceholder}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}
