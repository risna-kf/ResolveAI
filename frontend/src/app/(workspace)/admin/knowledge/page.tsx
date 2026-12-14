import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function AdminKnowledgePage() {
  return (
    <FeaturePlaceholder
      portalLabel="Administrator Portal"
      title="Knowledge Base Management"
      description="Upload, index, and govern internal documentation used for RAG grounding."
      plannedCapabilities={[
        "Document upload and chunking status monitoring",
        "Publish/archive lifecycle for IT runbooks",
        "Embedding freshness and retrieval coverage checks",
        "Source attribution verification",
      ]}
    />
  );
}
