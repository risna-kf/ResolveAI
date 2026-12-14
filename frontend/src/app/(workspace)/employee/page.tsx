import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function EmployeeDashboardPage() {
  return (
    <FeaturePlaceholder
      portalLabel="Employee Portal"
      title="Employee Dashboard"
      description="Welcome to your intelligent support workspace."
      primaryAction={{
        label: "Open AI Assistant",
        href: "/employee/assistant",
      }}
      metrics={[
        { label: "Total tickets", value: "124", hint: "Illustrative data" },
        { label: "Pending", value: "18", hint: "Illustrative data" },
        { label: "Resolved", value: "106", hint: "Illustrative data" },
        { label: "AI resolution", value: "78%", hint: "Illustrative data" },
      ]}
      plannedCapabilities={[
        "Instant AI troubleshooting before ticket escalation",
        "Real-time status tracking for open employee requests",
        "Knowledge base suggestions grounded in internal docs",
        "Seamless escalation to IT support engineers",
      ]}
    />
  );
}
