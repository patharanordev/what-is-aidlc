"use client";

import { useMemo, type ReactNode } from "react";
import type { AidlcCatalog } from "@/core/catalog";
import { SampleContext } from "../SampleContext";

interface SampleProviderProps {
  catalog: AidlcCatalog;
  openName: string | null;
  onOpen: (documentName: string) => void;
  onClose: () => void;
  children: ReactNode;
}

/** Lets any document name below it look up and open its sample. */
export function SampleProvider({ catalog, openName, onOpen, onClose, children }: SampleProviderProps) {
  const value = useMemo(
    () => ({ find: (name: string) => catalog.findSample(name), openName, open: onOpen, close: onClose }),
    [catalog, openName, onOpen, onClose],
  );
  return <SampleContext.Provider value={value}>{children}</SampleContext.Provider>;
}
