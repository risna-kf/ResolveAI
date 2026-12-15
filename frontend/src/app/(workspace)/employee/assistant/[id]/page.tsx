import { AssistantWorkspace } from "@/features/assistant/components/assistant-workspace";

export default async function EmployeeAssistantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AssistantWorkspace initialConversationId={id} />;
}
