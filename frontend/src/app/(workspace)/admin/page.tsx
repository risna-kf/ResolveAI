import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function AdminDashboardPage() {
  return (
    <FeaturePlaceholder
      portalLabel="Administrator Portal"
      title="Administrator Dashboard"
      description="Govern user roles, RAG knowledge sources, AI orchestration, and compliance logs."
      primaryAction={{
        label: "View Analytics",
        href: "/admin/analytics",
      }}
      metrics={[
        { label: "Active users", value: "312", hint: "Illustrative data" },
        { label: "Indexed KB docs", value: "86", hint: "Illustrative data" },
        { label: "AI deflection", value: "78%", hint: "Illustrative data" },
        { label: "Audit events (24h)", value: "420", hint: "Illustrative data" },
      ]}
      plannedCapabilities={[
        "Role-based access governance across Employee, Support, and Admin",
        "Document ingestion pipeline status for RAG grounding",
        "AI confidence thresholds and escalation guardrails",
        "Immutable security and administrative audit logging",
      ]}
    />
  );
}
