import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => {
  cleanup();
  // The locale choice is persisted; reset it so tests stay independent.
  if (typeof localStorage !== "undefined") localStorage.clear();
});
