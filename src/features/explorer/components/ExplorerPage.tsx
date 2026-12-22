"use client";

import { useMemo, useRef } from "react";
import { defaultCatalog, type AidlcCatalog } from "@/core/catalog";
import type { Term } from "@/core/domain";
import { DetailPanel, DetailResolver } from "@/features/details";
import { FilterBar } from "@/features/filters";
import { FlowBoard } from "@/features/flow";
import { ConceptBar } from "@/features/glossary";
import { ReworkArrows, ReworkList } from "@/features/rework";
import { useExplorer } from "../hooks/useExplorer";
import styles from "./Explorer.module.css";
import { Legend } from "./Legend";

/** Terms shown as the Intent → Unit → Story → Bolt chain; the rest become extras. */
const CHAIN_KEYS = ["intent", "unit", "story", "bolt"] as const;

/** Root client component: wires state, filters, flow, rework paths and the detail panel. */
export function ExplorerPage({ catalog = defaultCatalog }: { catalog?: AidlcCatalog }) {
  const { state, actions } = useExplorer();
  const boardRef = useRef<HTMLDivElement>(null);
  const resolver = useMemo(() => new DetailResolver(catalog), [catalog]);
  const [chain, extras] = useMemo(() => splitTerms(catalog.terms), [catalog]);

  const selection = state.selection;
  const selectedTerm = selection.kind === "term" ? selection.key : null;
  const selectedRework = selection.kind === "rework" ? (catalog.findReworkCase(selection.key) ?? null) : null;

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>AI-DLC flow · ทุก stage ตั้งแต่ต้นจนจบ</h1>
        <p className={styles.subtitle}>
          อิง awslabs/aidlc-workflows v2 และ AI-DLC Method Definition · คลิก stage เพื่อดูเอกสารและ role
        </p>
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
          <p className={styles.note}>
            ตาราง role เป็นการ map ที่แนะนำ ไม่ใช่ข้อกำหนดของ framework · v2 มี 33 stage รวม phase 0 (profile นับ 30)
          </p>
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
