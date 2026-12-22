import type { StageProps } from "@/core/domain";
import { initializationStages } from "./initialization.data";
import { ideationStages } from "./ideation.data";
import { inceptionStages } from "./inception.data";
import { constructionStages } from "./construction.data";
import { operationStages } from "./operation.data";

/** All 33 stages, phase by phase. */
export const stages: readonly StageProps[] = [
  ...initializationStages,
  ...ideationStages,
  ...inceptionStages,
  ...constructionStages,
  ...operationStages,
];
