"use client";

import { ArrowRight, BookOpen, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";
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
  const [selectedId, setSelectedId] = useState<string>(DEMO_KNOWLEDGE_ARTICLES[0].id);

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

  const activeArticle = articles.find((item) => item.id === selectedId) ?? articles[0] ?? null;

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-3 rounded-xl border border-border bg-surface-lowest p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help guides (e.g., VPN, printer, password, MFA)..."
            aria-label="Search knowledge base"
            className="h-10 w-full rounded-lg border border-input bg-surface-low pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-surface-low text-muted-foreground hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {articles.length === 0 || !activeArticle ? (
        <EmptyState
          icon={BookOpen}
          title="No matching help guides"
          description="Try another keyword or clear the category filter."
        />
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <section className="flex flex-col gap-2.5 lg:col-span-5">
            {articles.map((article) => {
              const selected = article.id === activeArticle.id;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedId(article.id)}
                  className={cn(
                    "flex w-full flex-col gap-1.5 rounded-xl border p-4 text-left transition-colors",
                    selected
                      ? "border-primary bg-primary/5"
                      : "border-border bg-surface-lowest hover:border-primary/50"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{article.title}</span>
                    <Badge variant="secondary" className="shrink-0 text-[10px]">
                      {article.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{article.summary}</p>
                </button>
              );
            })}
          </section>

          <article className="flex flex-col gap-4 rounded-xl border border-border bg-surface-lowest p-6 lg:col-span-7">
            <header className="border-b border-border pb-4">
              <div className="mb-1.5 flex items-center gap-2">
                <Badge variant="outline">{activeArticle.category}</Badge>
                <span className="text-xs text-muted-foreground">
                  Updated {activeArticle.updatedAt}
                </span>
              </div>
              <h2 className="font-heading text-xl font-semibold">{activeArticle.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{activeArticle.summary}</p>
            </header>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Troubleshooting Steps
              </h3>
              <div className="space-y-2">
                {activeArticle.content.map((step) => (
                  <div
                    key={step}
                    className="rounded-lg border border-border bg-surface-low/60 p-3 text-sm"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <Link
                href={`${basePath}/knowledge/${activeArticle.id}`}
                className="text-xs font-medium text-primary hover:underline"
              >
                Open standalone page
              </Link>
              <Link
                href="/employee/assistant"
                className={buttonVariants({ variant: "default", size: "sm" })}
              >
                <span>Still stuck? Ask ResolveAI</span>
                <ArrowRight className="size-4" />
              </Link>
            </footer>
          </article>
        </div>
      )}
    </div>
  );
}
