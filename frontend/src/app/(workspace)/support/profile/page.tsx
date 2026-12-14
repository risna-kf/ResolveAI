import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function SupportProfilePage() {
  return (
    <FeaturePlaceholder
      portalLabel="IT Support Portal"
      title="Support Engineer Profile"
      description="Configure shift availability, specialty queues, and escalation alerts."
      plannedCapabilities={[
        "On-call and availability status controls",
        "Specialty queue routing tags (Network, IAM, Hardware)",
        "High-priority SLA breach notification preferences",
        "Engineer performance summary",
      ]}
    />
  );
}
