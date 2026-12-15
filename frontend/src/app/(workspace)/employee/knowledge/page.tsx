import { KnowledgeBaseView } from "@/features/knowledge/components/knowledge-base-view";

export default function EmployeeKnowledgePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">IT Help Guides</h1>
        <p className="text-sm text-muted-foreground">
          Browse step-by-step troubleshooting guides approved by your IT team.
        </p>
      </div>
      <KnowledgeBaseView basePath="/employee" />
    </div>
  );
}
