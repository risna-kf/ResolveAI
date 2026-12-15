import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { KnowledgeBaseView } from "@/features/knowledge/components/knowledge-base-view";

export default function EmployeeKnowledgePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Employee Portal • Read-Only"
        title="Knowledge Base"
        description="Search and read authorised enterprise IT troubleshooting documentation."
      />
      <IllustrativeBanner message="Employees have read-only access to approved organisational knowledge. Document uploads and indexing are governed by Administrators." />
      <KnowledgeBaseView basePath="/employee" />
    </div>
  );
}
