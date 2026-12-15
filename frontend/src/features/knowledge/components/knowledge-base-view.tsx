"use client";

import { BookOpen, FileText, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";
import type { TicketCategory } from "@/types/domain";

const CATEGORIES: Array<"All" | TicketCategory> = [
  "All",
  "Network",
  "Security",
  "Software",
  "Hardware",
  "Account & Access",
];

interface KnowledgeBaseViewProps {
  basePath: string;
}

export function KnowledgeBaseView({ basePath }: KnowledgeBaseViewProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | TicketCategory>("All");

  const articles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_KNOWLEDGE_ARTICLES.filter((article) => {
      const matchesCategory = category === "All" || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.sourceFile.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search authorised IT knowledge articles and runbooks..."
            aria-label="Search knowledge base"
            className="pl-8"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={buttonVariants({
                variant: category === cat ? "default" : "outline",
                size: "xs",
              })}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {articles.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No matching articles"
          description="Try broadening your search terms or clearing the selected category."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <Card key={article.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline">{article.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {article.version} • {article.updatedAt}
                  </span>
                </div>
                <CardTitle className="text-lg">
                  <Link
                    href={`${basePath}/knowledge/${article.id}`}
                    className="hover:text-primary hover:underline"
                  >
                    {article.title}
                  </Link>
                </CardTitle>
                <CardDescription>{article.summary}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between gap-2 border-t pt-4 text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <FileText className="size-3.5" />
                  <span>{article.sourceFile}</span>
                </span>
                <Link
                  href={`${basePath}/knowledge/${article.id}`}
                  className={buttonVariants({ variant: "outline", size: "xs" })}
                >
                  Read Guide
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
