import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function EmployeeAssistantPage() {
  return (
    <FeaturePlaceholder
      portalLabel="Employee Portal"
      title="AI Support Assistant"
      description="Guided troubleshooting powered by Gemini and internal RAG knowledge in Phase 06–07."
      primaryAction={{
        label: "Submit a Ticket",
        href: "/employee/tickets",
      }}
      plannedCapabilities={[
        "Multi-turn troubleshooting conversation workspace",
        "Cited runbook snippets from approved IT documentation",
        "One-click escalation into a pre-filled support ticket",
        "Confidence-aware handoff to IT Support Engineers",
      ]}
    />
  );
}
