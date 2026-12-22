import type { CatalogData } from "@/core/catalog/CatalogData";
import { gates } from "./gates.data";
import { phases } from "./phases.data";
import { profiles } from "./profiles.data";
import { reworkCases } from "./rework.data";
import { roles } from "./roles.data";
import { samples } from "./samples";
import { sharedDocuments } from "./sharedDocuments.data";
import { stages } from "./stages";
import { terms } from "./terms.data";
import { unitKinds } from "./unitKinds.data";

/** Everything the app shows, sourced from the AI-DLC v2 docs and the method whitepaper. */
export const catalogData: CatalogData = {
  roles, phases, stages, profiles, gates, reworkCases, terms, unitKinds, sharedDocuments, samples,
};
