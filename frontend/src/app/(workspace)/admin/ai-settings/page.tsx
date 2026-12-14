import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function AdminAiSettingsPage() {
  return (
    <FeaturePlaceholder
      portalLabel="Administrator Portal"
      title="AI Settings"
      description="Configure server-side Gemini assistant behavior, confidence thresholds, and guardrails."
      plannedCapabilities={[
        "Escalation confidence threshold tuning",
        "RAG retrieval top-k and citation requirements",
        "System prompt versioning stored securely on FastAPI",
        "Evaluation benchmark triggers",
      ]}
    />
  );
}
