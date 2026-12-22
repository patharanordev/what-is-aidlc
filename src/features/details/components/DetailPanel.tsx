import type { AidlcCatalog } from "@/core/catalog";
import type { Selection } from "@/features/explorer/model";
import { useI18n } from "@/shared/i18n";
import { Button } from "@/shared/ui/shadcn";
import type { DetailView } from "../model";
import styles from "./Detail.module.css";
import { HomeDetail } from "./HomeDetail";
import { ProfileDetail } from "./ProfileDetail";
import { ReworkDetail } from "./ReworkDetail";
import { RolesDetail } from "./RolesDetail";
import { SearchDetail } from "./SearchDetail";
import { StageDetail } from "./StageDetail";
import { TermDetail } from "./TermDetail";

interface DetailPanelProps {
  view: DetailView;
  catalog: AidlcCatalog;
  /** Bottom sheet visibility on small screens; always visible on desktop. */
  open: boolean;
  onClose: () => void;
  onNavigate: (selection: Selection) => void;
}

/** Side panel (desktop) or bottom sheet (mobile) that renders one DetailView. */
export function DetailPanel({ view, catalog, open, onClose, onNavigate }: DetailPanelProps) {
  const { t } = useI18n();
  return (
    <aside className={styles.panel} aria-label={t.details.label} aria-live="polite" data-open={open}>
      <Button variant="outline" size="sm" className={styles.close} onClick={onClose}>
        {t.details.close}
      </Button>
      <DetailBody view={view} catalog={catalog} onNavigate={onNavigate} />
    </aside>
  );
}

function DetailBody({ view, catalog, onNavigate }: Pick<DetailPanelProps, "view" | "catalog" | "onNavigate">) {
  switch (view.kind) {
    case "stage":
      return (
        <StageDetail
          stage={view.stage}
          phaseName={catalog.phases[view.stage.phaseId]?.name ?? ""}
          allProfiles={catalog.profiles}
          runningProfiles={view.profiles}
          terms={view.terms}
          reworkCases={view.reworkCases}
          unitKinds={catalog.unitKinds}
          onNavigate={onNavigate}
        />
      );
    case "term":
      return <TermDetail term={view.term} catalog={catalog} onNavigate={onNavigate} />;
    case "rework":
      return <ReworkDetail rework={view.rework} catalog={catalog} onNavigate={onNavigate} />;
    case "search":
      return <SearchDetail result={view.result} onNavigate={onNavigate} />;
    case "roles":
      return <RolesDetail roles={view.roles} stages={view.stages} profile={view.profile} onNavigate={onNavigate} />;
    case "profile":
      return (
        <ProfileDetail
          profile={view.profile}
          stages={view.stages}
          documentCount={view.documentCount}
          gates={view.gates}
          onNavigate={onNavigate}
        />
      );
    case "home":
      return <HomeDetail sharedDocuments={catalog.sharedDocuments} />;
  }
}
