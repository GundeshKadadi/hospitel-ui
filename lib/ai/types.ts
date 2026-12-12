
export type CopilotRole = "user" | "assistant";

export type CopilotMessage = {
  role: CopilotRole;
  content: string;
};

export type DischargeBlocker = {
  id: string;
  category: "lab" | "pharmacy" | "billing" | "doctor" | "other";
  description: string;
  status: "pending" | "in_progress" | "completed";
  updatedAt?: string;
};

export type DischargeAssessment = {
  patientId: string;
  blockers: DischargeBlocker[];
  completedItems: number;
  pendingItems: number;
  readiness: "blocked" | "review_required" | "ready_for_clinical_review";
};
