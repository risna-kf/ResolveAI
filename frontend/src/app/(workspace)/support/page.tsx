import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function SupportDashboardPage() {
  return (
    <FeaturePlaceholder
      portalLabel="IT Support Portal"
      title="IT Support Dashboard"
      description="Monitor incoming escalations, queue health, and active SLA targets."
      primaryAction={{
        label: "View Ticket Queue",
        href: "/support/tickets",
      }}
      metrics={[
        { label: "Unassigned queue", value: "14", hint: "Illustrative data" },
        { label: "Assigned to you", value: "6", hint: "Illustrative data" },
        { label: "SLA on track", value: "94%", hint: "Illustrative data" },
        { label: "AI triage context", value: "100%", hint: "Illustrative data" },
      ]}
      plannedCapabilities={[
        "Live priority queue sorted by SLA urgency",
        "AI-generated incident summaries on escalated tickets",
        "One-click ticket claiming and reassignment",
        "Suggested runbooks and reply drafts for engineers",
      ]}
    />
  );
}
