import type { Role } from "@/core/domain";

/** Human roles used to filter stages (a suggested mapping, not defined by the framework). */
export const roles: readonly Role[] = [
  "PO",
  "Sponsor",
  "UX",
  "Architect / Tech Lead",
  "Dev",
  "QA",
  "Security",
  "Compliance",
  "Platform",
  "DevOps",
  "SRE",
  "Delivery Manager",
];
