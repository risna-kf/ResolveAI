import { PageHeader } from "@/components/shared/page-header";
import { KnowledgeBaseView } from "@/features/knowledge/components/knowledge-base-view";

export default function SupportKnowledgePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Help Guides"
        description="Reference approved troubleshooting documentation while resolving tickets."
      />
      <KnowledgeBaseView basePath="/support" />
    </div>
  );
}
