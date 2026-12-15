"use client";

import { ArrowRight, BookOpen, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { DocumentStatusBadge } from "@/components/shared/status-badges";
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
    <div className="flex flex-col gap-6">
      {/* Search Bar & Category Chips matching Stitch zip6 */}
      <section className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-coral" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by meaning, error code, or device..."
            aria-label="Search knowledge base"
            className="w-full rounded-sm border border-border bg-surface-low py-2.5 pr-4 pl-11 text-[15px] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-sm px-2.5 py-1 text-[11px] font-semibold transition-colors",
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-surface-low text-muted-foreground hover:text-foreground"
              )}
            >
              {cat === "All" ? `All (${DEMO_KNOWLEDGE_ARTICLES.length})` : cat}
            </button>
          ))}
        </div>
      </section>

      {articles.length === 0 || !activeArticle ? (
        <EmptyState
          icon={BookOpen}
          title="No matching articles"
          description="Try broadening your search terms or clearing the selected category."
        />
      ) : (
        /* Results List (5 cols) + Read-Only Document Reader (7 cols) matching Stitch zip6 */
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <section className="flex flex-col gap-2.5 lg:col-span-5">
            <h2 className="font-heading text-base font-semibold">Matched documents</h2>
            {articles.map((article) => {
              const selected = article.id === activeArticle.id;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedId(article.id)}
                  className={cn(
                    "flex w-full flex-col gap-1.5 rounded-md border p-4 text-left transition-colors",
                    selected
                      ? "border-coral bg-surface-low"
                      : "border-border bg-surface-lowest hover:border-primary"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold">{article.sourceFile}</span>
                    <span className="font-mono text-[11px] text-emerald-400">
                      {article.version}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{article.summary}</p>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {article.category} • {article.details}
                  </span>
                </button>
              );
            })}
          </section>

          <article className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6 lg:col-span-7">
            <header className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase text-coral">
                  Read-Only Document • {activeArticle.version}
                </span>
                <h2 className="mt-0.5 font-heading text-xl font-semibold">
                  {activeArticle.sourceFile}
                </h2>
              </div>
              <DocumentStatusBadge status={activeArticle.indexingStatus} />
            </header>

            <div className="flex flex-col gap-3 text-sm">
              <h3 className="font-heading text-base font-semibold">{activeArticle.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{activeArticle.summary}</p>
              <div className="flex flex-col gap-1.5 rounded-sm border border-border bg-surface-low p-4">
                <span className="text-xs font-semibold">Approved Troubleshooting Steps</span>
                <ul className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                  {activeArticle.content.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <Link
                href={`${basePath}/knowledge/${activeArticle.id}`}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Open full document page
              </Link>
              <Link
                href="/employee/assistant"
                className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3.5 py-2 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Troubleshoot with AI</span>
                <ArrowRight className="size-4" />
              </Link>
            </footer>
          </article>
        </div>
      )}
    </div>
  );
}
