import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function EmployeeKnowledgePage() {
  return (
    <FeaturePlaceholder
      portalLabel="Employee Portal"
      title="Knowledge Search"
      description="Search verified IT guides, onboarding checklists, and self-service runbooks."
      plannedCapabilities={[
        "Semantic search across internal IT documentation",
        "Category filtering for VPN, SSO, hardware, and software",
        "Helpful/unhelpful feedback signals for knowledge curation",
        "Direct link to escalate unresolved guides into tickets",
      ]}
    />
  );
}
