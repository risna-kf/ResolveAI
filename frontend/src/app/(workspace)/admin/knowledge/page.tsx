"use client";

import { FileUp, RefreshCw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { DocumentStatusBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";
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
          ? { ...doc, indexingStatus: "Indexed", chunks: 20, details: "20 chunks" }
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
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal • Enterprise RAG"
        title="Knowledge Base Management"
        description="Upload authorised documents (PDF, TXT, Markdown up to 10 MB), monitor chunk indexing, and govern retrieval access."
        actions={
          <Button type="button" onClick={() => setUploadOpen(true)}>
            <FileUp className="size-4" />
            <span>Upload Document</span>
          </Button>
        }
      />

      <IllustrativeBanner message="Example document statuses and pgvector indexing pipeline. Removing a document also removes its searchable vector chunks on the backend." />

      <Card>
        <CardHeader>
          <CardTitle>Indexed Enterprise Documents</CardTitle>
          <CardDescription>
            Supported formats: PDF, TXT, Markdown • Proposed maximum file size: 10 MB
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-muted-foreground">
                  <th className="py-2.5 pr-4 font-medium">Document</th>
                  <th className="py-2.5 pr-4 font-medium">Category</th>
                  <th className="py-2.5 pr-4 font-medium">Version</th>
                  <th className="py-2.5 pr-4 font-medium">Status</th>
                  <th className="py-2.5 pr-4 font-medium">Details</th>
                  <th className="py-2.5 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-muted/40">
                    <td className="py-3 pr-4">
                      <Link
                        href={`/admin/knowledge/${doc.id}`}
                        className="font-medium hover:text-primary hover:underline"
                      >
                        {doc.sourceFile}
                      </Link>
                      <p className="text-xs text-muted-foreground">{doc.title}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <Badge variant="outline">{doc.category}</Badge>
                    </td>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">{doc.version}</td>
                    <td className="py-3 pr-4">
                      <DocumentStatusBadge status={doc.indexingStatus} />
                    </td>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">{doc.details}</td>
                    <td className="py-3 text-right">
                      <div className="flex justify-end gap-1.5">
                        <Link
                          href={`/admin/knowledge/${doc.id}`}
                          className={buttonVariants({ variant: "outline", size: "xs" })}
                        >
                          Preview
                        </Link>
                        <Button
                          type="button"
                          variant="outline"
                          size="xs"
                          onClick={() => handleReindex(doc.id)}
                        >
                          <RefreshCw className="size-3" />
                          <span>Reindex</span>
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="xs"
                          onClick={() => setDocToDelete(doc)}
                        >
                          <Trash2 className="size-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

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
                className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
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
