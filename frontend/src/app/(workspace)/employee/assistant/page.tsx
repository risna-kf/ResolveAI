import { AssistantWorkspace } from "@/features/assistant/components/assistant-workspace";

export default async function EmployeeAssistantPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return <AssistantWorkspace initialQuery={q} />;
}
