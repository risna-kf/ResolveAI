"use client";

import { Lock, Sliders } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdminAiSettingsPage() {
  const [model, setModel] = useState("gemini-2.5-flash");
  const [topK, setTopK] = useState("5");
  const [responseStyle, setResponseStyle] = useState("Concise Step-by-Step");
  const [fallbackBehaviour, setFallbackBehaviour] = useState("Offer Human Support Ticket");
  const [requireApproval, setRequireApproval] = useState(true);
  const [instructions, setInstructions] = useState(
    "You are ResolveAI, an internal enterprise IT support assistant. Ground answers strictly in retrieved organisational documents and ask for approval before creating support tickets."
  );

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    toast.success("AI Configuration saved (preview)", {
      description: `Model: ${model} • Top-K: ${topK} • Human approval: ${requireApproval ? "Enforced" : "Off"}`,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal"
        title="AI Configuration"
        description="Configure assistant instructions, model routing, retrieval limits, fallback behaviour, and approval gates."
      />

      <IllustrativeBanner message="Security rule: Gemini API keys and database credentials remain strictly in backend environment variables and are never exposed to the browser." />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sliders className="size-4" />
              <span>Assistant &amp; Retrieval Settings</span>
            </CardTitle>
            <CardDescription>
              Saved configurations apply server-side via the FastAPI orchestration service.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ai-model">Supported Model</Label>
                  <select
                    id="ai-model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
                  >
                    <option value="gemini-2.5-flash">Gemini 2.5 Flash (Default)</option>
                    <option value="gemini-2.5-pro">Gemini 2.5 Pro (Complex Diagnostics)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ai-topk">RAG Retrieval Result Limit (Top-K)</Label>
                  <Input
                    id="ai-topk"
                    type="number"
                    min={1}
                    max={15}
                    value={topK}
                    onChange={(e) => setTopK(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ai-style">Response Style</Label>
                  <select
                    id="ai-style"
                    value={responseStyle}
                    onChange={(e) => setResponseStyle(e.target.value)}
                    className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
                  >
                    <option value="Concise Step-by-Step">Concise Step-by-Step</option>
                    <option value="Detailed Engineering">Detailed Engineering</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ai-fallback">No-Match Fallback Behaviour</Label>
                  <select
                    id="ai-fallback"
                    value={fallbackBehaviour}
                    onChange={(e) => setFallbackBehaviour(e.target.value)}
                    className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
                  >
                    <option value="Offer Human Support Ticket">Offer Human Support Ticket</option>
                    <option value="Ask Clarifying Questions">Ask Clarifying Questions</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ai-instructions">System Instructions</Label>
                <Textarea
                  id="ai-instructions"
                  rows={4}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </div>

              <label className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm">
                <div>
                  <p className="font-medium">Enforce Human-in-the-Loop Ticket Approval</p>
                  <p className="text-xs text-muted-foreground">
                    LangGraph pauses before executing the create_support_ticket tool.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={requireApproval}
                  onChange={(e) => setRequireApproval(e.target.checked)}
                  className="size-4 accent-indigo-600"
                />
              </label>

              <Button type="submit">Save AI Configuration</Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lock className="size-4 text-emerald-500" />
              <span>Credential Boundary</span>
            </CardTitle>
            <CardDescription>Server-managed secrets status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex items-center justify-between rounded-lg border p-3">
              <span>GEMINI_API_KEY</span>
              <Badge variant="outline">Backend Env Only</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <span>SUPABASE_SERVICE_ROLE</span>
              <Badge variant="outline">Backend Env Only</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <span>PGVECTOR_DATABASE_URL</span>
              <Badge variant="outline">Backend Env Only</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
