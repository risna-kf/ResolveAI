import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function SupportTicketsQueuePage() {
  return (
    <FeaturePlaceholder
      portalLabel="IT Support Portal"
      title="Ticket Queue"
      description="Triage unassigned employee requests and AI-escalated incidents."
      plannedCapabilities={[
        "Filter by priority, category, and escalation reason",
        "Inspect full AI conversation transcript prior to escalation",
        "Claim tickets or route to specialized engineering groups",
        "Bulk status and priority updates",
      ]}
    />
  );
}
