"use client";

import { createContext, useContext } from "react";
import type { AidlcCatalog } from "@/core/catalog";
import type { PhaseId, StageId } from "@/core/domain";
import type { LayoutStrategy } from "../model";

/** What flow nodes need besides their own data: the catalog and the actions they trigger. */
export interface FlowContextValue {
  catalog: AidlcCatalog;
  direction: LayoutStrategy["direction"];
  profileKey: string | null;
  onSelectStage: (id: StageId) => void;
  onTogglePhase: (id: PhaseId) => void;
}

export const FlowContext = createContext<FlowContextValue | null>(null);

export function useFlow(): FlowContextValue {
  const value = useContext(FlowContext);
  if (!value) throw new Error("Flow nodes must render inside <FlowBoard>");
  return value;
}
