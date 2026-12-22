"use client";

import { useState } from "react";
import type { AidlcCatalog } from "@/core/catalog";
import { ExplorerActions, ExplorerState, reworkRevealer } from "../model";

/** Explorer state plus stable action callbacks (created once per component). */
export function useExplorer(catalog: AidlcCatalog): { state: ExplorerState; actions: ExplorerActions } {
  const [state, setState] = useState(ExplorerState.initial);
  const [actions] = useState(() => new ExplorerActions(setState, reworkRevealer(catalog)));
  return { state, actions };
}
