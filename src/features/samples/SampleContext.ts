"use client";

import { createContext, useContext } from "react";
import type { DocumentSample } from "@/core/domain";

/** Sample lookup and open/close actions shared with every document name. */
export interface SampleContextValue {
  /** The sample for a document name, if one exists. */
  find: (documentName: string) => DocumentSample | undefined;
  /** Document name whose sample is open, or null. */
  openName: string | null;
  open: (documentName: string) => void;
  close: () => void;
}

/** No samples by default, so document lists also render outside the explorer (e.g. in unit tests). */
export const SampleContext = createContext<SampleContextValue>({
  find: () => undefined,
  openName: null,
  open: () => {},
  close: () => {},
});

export function useSamples(): SampleContextValue {
  return useContext(SampleContext);
}
