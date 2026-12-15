import { notFound } from "next/navigation";
import { KnowledgeDetailView } from "@/features/knowledge/components/knowledge-detail-view";
import { DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";

export default async function EmployeeKnowledgeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = DEMO_KNOWLEDGE_ARTICLES.find((item) => item.id === id);
  if (!article) {
    notFound();
  }

  return <KnowledgeDetailView article={article} basePath="/employee" />;
}
