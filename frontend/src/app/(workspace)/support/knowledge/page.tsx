import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { KnowledgeBaseView } from "@/features/knowledge/components/knowledge-base-view";

export default function SupportKnowledgePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="IT Support Portal"
        title="Support Knowledge Base"
        description="Reference approved troubleshooting documentation while resolving escalated tickets."
      />
      <IllustrativeBanner />
      <KnowledgeBaseView basePath="/support" />
    </div>
  );
}
