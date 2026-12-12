
import type {
  DischargeAssessment,
  DischargeBlocker,
} from "./types";

export function assessDischarge(
  patientId: string,
  blockers: DischargeBlocker[]
): DischargeAssessment {
  const pendingItems = blockers.filter(
    (item) => item.status !== "completed"
  );

  const completedItems = blockers.length - pendingItems.length;

  const hasPendingClinicalReview = pendingItems.some(
    (item) =>
      item.category === "doctor" ||
      item.category === "lab"
  );

  let readiness: DischargeAssessment["readiness"];

  if (pendingItems.length > 0) {
    readiness = "blocked";
  } else if (hasPendingClinicalReview) {
    readiness = "review_required";
  } else {
    readiness = "ready_for_clinical_review";
  }

  return {
    patientId,
    blockers: pendingItems,
    completedItems,
    pendingItems: pendingItems.length,
    readiness,
  };
}
