import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function SupportHistoryPage() {
  return (
    <FeaturePlaceholder
      portalLabel="IT Support Portal"
      title="Resolution History"
      description="Review closed tickets, root causes, and candidate articles for the knowledge base."
      plannedCapabilities={[
        "Searchable archive of resolved incidents",
        "Promote recurring resolutions into published KB articles",
        "Post-incident satisfaction and turnaround metrics",
        "Exportable incident summaries",
      ]}
    />
  );
}
