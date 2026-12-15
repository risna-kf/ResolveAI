import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";
import { DocumentStatusBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";
import type { KnowledgeArticle } from "@/types/domain";

interface KnowledgeDetailViewProps {
  article: KnowledgeArticle;
  basePath: string;
}

export function KnowledgeDetailView({ article, basePath }: KnowledgeDetailViewProps) {
  const related = DEMO_KNOWLEDGE_ARTICLES.filter((item) => article.relatedIds.includes(item.id));

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href={`${basePath}/knowledge`}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Knowledge Base</span>
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{article.category}</Badge>
          <Badge variant="secondary">{article.version}</Badge>
          <DocumentStatusBadge status={article.indexingStatus} />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">{article.title}</h1>
        <p className="text-sm text-muted-foreground">{article.summary}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader>
            <CardTitle>Troubleshooting Steps &amp; Guidance</CardTitle>
            <CardDescription>
              Authorised enterprise document • Updated {article.updatedAt}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {article.content.map((paragraph) => (
              <div key={paragraph} className="rounded-lg border bg-muted/30 p-3.5 leading-relaxed">
                {paragraph}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="size-4 text-indigo-500" />
                <span>Document Reference</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Source File</span>
                <span className="font-medium">{article.sourceFile}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Format</span>
                <span className="font-medium">{article.fileType}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Access Scope</span>
                <span className="font-medium">{article.accessScope}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">RAG Chunks</span>
                <span className="font-medium">{article.details}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Related Articles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {related.length === 0 ? (
                <p className="text-xs text-muted-foreground">No related articles.</p>
              ) : (
                related.map((item) => (
                  <Link
                    key={item.id}
                    href={`${basePath}/knowledge/${item.id}`}
                    className="block rounded-lg border p-3 text-xs hover:bg-muted/50"
                  >
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-0.5 text-muted-foreground">{item.category}</p>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
