import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function SupportAssignedPage() {
  return (
    <FeaturePlaceholder
      portalLabel="IT Support Portal"
      title="Assigned Tickets"
      description="Active incidents currently owned by you with AI-assisted resolution workflows."
      plannedCapabilities={[
        "Threaded public replies and internal engineering notes",
        "AI-recommended troubleshooting steps and knowledge citations",
        "Status transitions (In Progress, Waiting on User, Resolved)",
        "SLA countdown indicators",
      ]}
    />
  );
}
