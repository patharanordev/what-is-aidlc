import type { DocumentSampleProps } from "@/core/domain";
import { recordSamples } from "./record.data";
import { ideationSamples } from "./ideation.data";
import { inceptionSamples } from "./inception.data";
import { constructionSamples } from "./construction.data";
import { spaceSamples } from "./space.data";

/** Example files for document names; content is made up, names and paths follow AI-DLC v2. */
export const samples: readonly DocumentSampleProps[] = [
  ...recordSamples,
  ...ideationSamples,
  ...inceptionSamples,
  ...constructionSamples,
  ...spaceSamples,
];
