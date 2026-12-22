"use client";

import { useMemo, useRef } from "react";
import { defaultCatalog, type AidlcCatalog } from "@/core/catalog";
import type { Term } from "@/core/domain";
import { DetailPanel, DetailResolver } from "@/features/details";
import { FilterBar } from "@/features/filters";
import { FlowBoard } from "@/features/flow";
import { ConceptBar } from "@/features/glossary";
import { ReworkArrows, ReworkList } from "@/features/rework";
import { LanguageSwitcher, useI18n } from "@/shared/i18n";
import { useExplorer } from "../hooks/useExplorer";
import styles from "./Explorer.module.css";
import { Legend } from "./Legend";

/** Terms shown as the Intent → Unit → Story → Bolt chain; the rest become extras. */
const CHAIN_KEYS = ["intent", "unit", "story", "bolt"] as const;

/** Root client component: wires state, filters, flow, rework paths and the detail panel. */
export function ExplorerPage({ catalog = defaultCatalog }: { catalog?: AidlcCatalog }) {
  const { state, actions } = useExplorer();
  const { t } = useI18n();
  const boardRef = useRef<HTMLDivElement>(null);
  const resolver = useMemo(() => new DetailResolver(catalog), [catalog]);
  const [chain, extras] = useMemo(() => splitTerms(catalog.terms), [catalog]);

  const selection = state.selection;
  const selectedTerm = selection.kind === "term" ? selection.key : null;
  const selectedRework = selection.kind === "rework" ? (catalog.findReworkCase(selection.key) ?? null) : null;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{t.app.title}</h1>
          <LanguageSwitcher />
        </div>
        <p className={styles.subtitle}>{t.app.subtitle}</p>
        <FilterBar
          profiles={catalog.profiles}
          roles={catalog.roles}
          profileKey={state.profileKey}
          selectedRoles={state.roles}
          query={state.query}
          onProfile={actions.chooseProfile}
          onRole={actions.toggleRole}
          onQuery={actions.search}
        />
      </header>
      <div className={styles.layout}>
        <main>
          <Legend />
          <ConceptBar chain={chain} extras={extras} selectedKey={selectedTerm} onSelect={actions.selectTerm} />
          <FlowBoard
            catalog={catalog}
            state={state}
            onSelectStage={actions.selectStage}
            boardRef={boardRef}
            overlay={<ReworkArrows boardRef={boardRef} rework={selectedRework} />}
          />
          <ReworkList cases={catalog.reworkCases} selectedKey={selectedRework?.key ?? null} onSelect={actions.selectRework} />
          <p className={styles.note}>{t.app.footnote}</p>
        </main>
        <DetailPanel
          view={resolver.resolve(state)}
          catalog={catalog}
          open={state.panelOpen && state.hasContext}
          onClose={actions.dismiss}
          onNavigate={actions.select}
        />
      </div>
    </>
  );
}

function splitTerms(terms: readonly Term[]): [Term[], Term[]] {
  const chainKeys: ReadonlySet<string> = new Set(CHAIN_KEYS);
  const chain = CHAIN_KEYS.map((key) => terms.find((t) => t.key === key)).filter((t): t is Term => t !== undefined);
  return [chain, terms.filter((t) => !chainKeys.has(t.key))];
}
