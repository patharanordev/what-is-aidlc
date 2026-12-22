import type { GateProps } from "@/core/domain";

/** Phase boundaries; the closing stage writes the phase boundary verification. */
export const gates: readonly GateProps[] = [
  {
    afterPhase: 0,
    label: {
      en: "No gate",
      th: "ไม่มี gate",
    },
    closingStageId: null,
  },
  {
    afterPhase: 1,
    label: { en: "Verification Gate 1", th: "Verification Gate 1" },
    closingStageId: "1.7",
  },
  {
    afterPhase: 2,
    label: { en: "Verification Gate 2", th: "Verification Gate 2" },
    closingStageId: "2.9",
  },
  {
    afterPhase: 3,
    label: { en: "Verification Gate 3", th: "Verification Gate 3" },
    closingStageId: "3.7",
  },
];
