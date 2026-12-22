"use client";

import { useState } from "react";
import { ExplorerActions, ExplorerState } from "../model";

/** Explorer state plus stable action callbacks (created once per component). */
export function useExplorer(): { state: ExplorerState; actions: ExplorerActions } {
  const [state, setState] = useState(ExplorerState.initial);
  const [actions] = useState(() => new ExplorerActions(setState));
  return { state, actions };
}
