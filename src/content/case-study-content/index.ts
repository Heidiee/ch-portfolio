// Maps case-study slug → content component. Each file ports docs/pages/<slug>.md.
import type { ComponentType } from "react";
import lyft from "./lyft";
import lyft_s from "./lyft_s";
import pinch from "./pinch";
import transit from "./transit";
import transit_s from "./transit_s";

export const caseStudyContent: Record<string, ComponentType> = {
  transit,
  transit_s,
  pinch,
  lyft,
  lyft_s,
};
