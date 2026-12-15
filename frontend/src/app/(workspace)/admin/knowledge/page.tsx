"use client";

import { ArrowRight, FileUp, RefreshCw, Trash2, Workflow } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { DocumentStatusBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEMO_KNOWLEDGE_ARTICLES, DEMO_WORKFLOW_STEPS } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";
import type { KnowledgeArticle, TicketCategory } from "@/types/domain";

export default function AdminKnowledgePage() {
  const [docs, setDocs] = useState<KnowledgeArticle[]>(DEMO_KNOWLEDGE_ARTICLES);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadFileName, setUploadFileName] = useState("");
  const [uploadCategory, setUploadCategory] = useState<TicketCategory>("Network");
  const [docToDelete, setDocToDelete] = useState<KnowledgeArticle | null>(null);

  const handleUpload = (event: FormEvent) => {
    event.preventDefault();
    if (!uploadTitle.trim() || !uploadFileName.trim()) {
      toast.error("Provide document title and choose a PDF, TXT, or Markdown file");
      return;
    }

    const newDoc: KnowledgeArticle = {
      id: `kb-${Date.now()}`,
      title: uploadTitle.trim(),
      category: uploadCategory,
      summary: "Uploaded for pgvector chunking and embedding generation.",
      content: ["Pending extraction preview."],
      sourceFile: uploadFileName.trim(),
      version: "v1.0",
      updatedAt: "Just now",
      indexingStatus: "Processing",
      chunks: 0,
      details: "Extracting text",
      fileType: uploadFileName.endsWith(".md")
        ? "Markdown"
        : uploadFileName.endsWith(".txt")
          ? "TXT"
          : "PDF",
      accessScope: "All Employees",
      relatedIds: [],
    };

    setDocs((prev) => [newDoc, ...prev]);
    setUploadOpen(false);
    setUploadTitle("");
    setUploadFileName("");
    toast.success("Document queued for RAG indexing", {
      description: `${newDoc.sourceFile} added to extraction pipeline.`,
    });
  };

  const handleReindex = (id: string) => {
    setDocs((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? { ...doc, indexingStatus: "Indexed", chunks: 24, details: "24 chunks" }
          : doc
      )
    );
    toast.success("Document reindexed (preview)");
  };

  const handleDelete = () => {
    if (!docToDelete) {
      return;
    }
    setDocs((prev) => prev.filter((doc) => doc.id !== docToDelete.id));
    toast.warning(`Removed ${docToDelete.sourceFile}`, {
      description: "Corresponding searchable vector chunks will be purged by FastAPI.",
    });
    setDocToDelete(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header matching Stitch zip7 */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-[28px] leading-[34px] font-semibold tracking-tight">
            RAG Knowledge &amp; Agent Workflows
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage enterprise vector documents and LangGraph human-approval rules.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-sm bg-coral px-3.5 py-2 text-[13px] font-semibold text-coral-foreground transition-opacity hover:opacity-90"
        >
          <FileUp className="size-4" />
          <span>Upload document</span>
        </button>
      </div>

      <IllustrativeBanner message="Example document statuses and pgvector indexing pipeline (Master Guide Section 07.3). Deleting a document also removes its vector chunks on the backend." />

      {/* Document Management Table matching Stitch zip7 */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-semibold">Enterprise RAG documents</h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            PDF / TXT / MD • Max 10 MB
          </span>
        </div>

        <div className="w-full overflow-x-auto rounded-md border border-border bg-surface-lowest">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-surface-low text-xs font-medium text-muted-foreground">
                <th className="px-4 py-2.5">Document</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Details</th>
                <th className="px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {docs.map((doc) => (
                <tr key={doc.id} className="transition-colors hover:bg-surface-low">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/knowledge/${doc.id}`}
                      className="font-medium hover:text-primary hover:underline"
                    >
                      {doc.sourceFile}
                    </Link>
                    <p className="text-xs text-muted-foreground">{doc.title}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{doc.category}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <DocumentStatusBadge status={doc.indexingStatus} />
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3 font-mono text-[11px] whitespace-nowrap tabular-nums",
                      doc.indexingStatus === "Failed" ? "text-destructive" : "text-muted-foreground"
                    )}
                  >
                    {doc.details}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/admin/knowledge/${doc.id}`}
                        className={buttonVariants({
                          variant: "outline",
                          size: "xs",
                          className: "rounded-sm",
                        })}
                      >
                        Preview
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleReindex(doc.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <RefreshCw className="size-3" />
                        <span>{doc.indexingStatus === "Failed" ? "Retry" : "Reindex"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDocToDelete(doc)}
                        aria-label={`Delete ${doc.sourceFile}`}
                        className="text-destructive hover:opacity-80"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7-Step LangGraph Agent Workflow + AI Configuration Summary matching Stitch zip7 */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6 lg:col-span-7">
          <header className="flex items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 font-heading text-base font-semibold">
                <Workflow className="size-4 text-coral" />
                <span>LangGraph agent workflow</span>
              </h2>
              <p className="text-xs text-muted-foreground">
                Controlled 7-step execution path with mandatory human approval
              </p>
            </div>
            <Link
              href="/admin/workflows"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-coral hover:underline"
            >
              <span>Execution history</span>
              <ArrowRight className="size-3" />
            </Link>
          </header>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DEMO_WORKFLOW_STEPS.map((node) => (
              <div
                key={node.step}
                className={cn(
                  "rounded-sm border bg-surface-low p-3",
                  node.step === "06" ? "border-coral" : "border-border"
                )}
              >
                <span className="font-mono text-[11px] text-coral">
                  {node.step} • {node.title.toUpperCase()}
                </span>
                <p className="mt-0.5 text-xs">{node.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold">AI configuration</h2>
            <Link
              href="/admin/ai-settings"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Edit settings
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-border text-xs">
            <div className="flex items-center justify-between py-2.5">
              <span className="text-muted-foreground">Active model</span>
              <span className="font-mono text-[11px]">gemini-2.5-flash</span>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <span className="text-muted-foreground">Retrieval top-K limit</span>
              <span className="font-mono text-[11px] tabular-nums">5 chunks</span>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <span className="text-muted-foreground">Ticket write approval</span>
              <Badge className="rounded-sm bg-[#0B3B24] text-[#86EFAC]">Enforced</Badge>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <span className="text-muted-foreground">API keys</span>
              <span className="font-mono text-[11px] text-muted-foreground">
                Server-only (.env)
              </span>
            </div>
          </div>
        </section>
      </div>

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Knowledge Document</DialogTitle>
            <DialogDescription>Accepted formats: PDF, TXT, Markdown (max 10 MB).</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpload} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="doc-title">Document Title</Label>
              <Input
                id="doc-title"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                placeholder="e.g., Remote Desktop Security Guide"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="doc-category">Category</Label>
              <select
                id="doc-category"
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as TicketCategory)}
                className="h-8 w-full rounded-sm border border-input bg-surface-low px-2.5 text-sm"
              >
                <option value="Network">Network</option>
                <option value="Security">Security</option>
                <option value="Software">Software</option>
                <option value="Hardware">Hardware</option>
                <option value="Account & Access">Account &amp; Access</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="doc-file">File (PDF, TXT, Markdown)</Label>
              <Input
                id="doc-file"
                type="file"
                accept=".pdf,.txt,.md"
                onChange={(e) => setUploadFileName(e.target.files?.[0]?.name ?? "")}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setUploadOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Upload &amp; Index</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(docToDelete)}
        onOpenChange={(open) => {
          if (!open) setDocToDelete(null);
        }}
        title={`Delete ${docToDelete?.sourceFile ?? "document"}?`}
        description="Deleting this document will also remove its corresponding searchable pgvector chunks from the knowledge index."
        confirmLabel="Delete Document"
        destructive
        onConfirm={handleDelete}
      />
    </div>
  );
}
