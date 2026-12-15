"use client";

import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Lock,
  MessageSquare,
  Paperclip,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { TicketPriorityBadge, TicketStatusBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { hasPermission } from "@/lib/auth/permissions";
import { DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";
import type {
  SupportTicket,
  TicketPriority,
  TicketStatus,
  TicketTimelineEvent,
  UserRole,
} from "@/types/domain";

const LIFECYCLE_STAGES: TicketStatus[] = [
  "Open",
  "Assigned",
  "In Progress",
  "Waiting for Employee",
  "Resolved",
  "Closed",
];

interface TicketDetailViewProps {
  initialTicket: SupportTicket;
  portalRole: UserRole;
  basePath: string;
}

export function TicketDetailView({ initialTicket, portalRole, basePath }: TicketDetailViewProps) {
  const [ticket, setTicket] = useState<SupportTicket>(initialTicket);
  const [replyText, setReplyText] = useState("");
  const [internalNoteText, setInternalNoteText] = useState("");
  const [resolutionDraft, setResolutionDraft] = useState(ticket.resolutionSummary ?? "");
  const [resolveConfirmOpen, setResolveConfirmOpen] = useState(false);

  const canManageTicket = hasPermission(portalRole, "assign_tickets");
  const canWriteInternalNotes = hasPermission(portalRole, "write_internal_notes");

  const suggestedArticles = DEMO_KNOWLEDGE_ARTICLES.filter((article) =>
    ticket.suggestedKnowledgeIds.includes(article.id)
  );

  const visibleTimeline = ticket.timeline.filter(
    (item) => !item.isInternalNote || canWriteInternalNotes
  );

  const handlePublicReply = (event: FormEvent) => {
    event.preventDefault();
    const message = replyText.trim();
    if (!message) {
      return;
    }

    const newEvent: TicketTimelineEvent = {
      id: `tl-${Date.now()}`,
      author:
        portalRole === "employee"
          ? ticket.requesterName
          : portalRole === "support"
            ? "Priya Nair"
            : "Elena Rostova",
      authorRole: portalRole,
      timestamp: "Just now",
      message,
    };

    setTicket((prev) => ({
      ...prev,
      status:
        portalRole === "employee" && prev.status === "Waiting for Employee"
          ? "In Progress"
          : prev.status,
      updatedAt: "Just now",
      timeline: [...prev.timeline, newEvent],
    }));
    setReplyText("");
    toast.success("Reply added to timeline");
  };

  const handleAddInternalNote = (event: FormEvent) => {
    event.preventDefault();
    const message = internalNoteText.trim();
    if (!message) {
      return;
    }

    const noteEvent: TicketTimelineEvent = {
      id: `tl-note-${Date.now()}`,
      author: portalRole === "support" ? "Priya Nair" : "Elena Rostova",
      authorRole: portalRole,
      timestamp: "Just now",
      message,
      isInternalNote: true,
    };

    setTicket((prev) => ({
      ...prev,
      timeline: [...prev.timeline, noteEvent],
    }));
    setInternalNoteText("");
    toast.success("Internal investigation note saved");
  };

  const handleResolveConfirm = () => {
    setTicket((prev) => ({
      ...prev,
      status: "Resolved",
      updatedAt: "Just now",
      resolutionSummary:
        resolutionDraft.trim() || "Troubleshooting completed and solution provided to employee.",
    }));
    toast.success(`Ticket ${ticket.id} marked as Resolved`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Link
            href={`${basePath}/tickets`}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to tickets</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-semibold text-muted-foreground">
              {ticket.id}
            </span>
            <TicketPriorityBadge priority={ticket.priority} />
            <TicketStatusBadge status={ticket.status} />
            <Badge variant="outline">{ticket.category}</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">{ticket.subject}</h1>
        </div>

        {portalRole === "employee" && ticket.status === "Resolved" ? (
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => {
                setTicket((prev) => ({ ...prev, status: "Closed", updatedAt: "Just now" }));
                toast.success("Resolution confirmed — ticket closed");
              }}
            >
              <CheckCircle2 className="size-4" />
              <span>Confirm Resolution</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setTicket((prev) => ({ ...prev, status: "In Progress", updatedAt: "Just now" }));
                toast.info("Ticket reopened for IT Support review");
              }}
            >
              <RotateCcw className="size-4" />
              <span>Request Reopening</span>
            </Button>
          </div>
        ) : null}
      </div>

      {/* 6-Stage Lifecycle Bar */}
      <Card>
        <CardContent className="pt-4">
          <div className="grid gap-2 sm:grid-cols-6">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const currentIndex = LIFECYCLE_STAGES.indexOf(ticket.status);
              const isCompleted = idx <= currentIndex;
              return (
                <div
                  key={stage}
                  className={cn(
                    "rounded-lg border px-2.5 py-2 text-center text-xs font-medium",
                    stage === ticket.status
                      ? "border-primary bg-primary/10 text-primary"
                      : isCompleted
                        ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300"
                        : "text-muted-foreground"
                  )}
                >
                  {stage}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Issue Description &amp; AI Summary</CardTitle>
              <CardDescription>
                Created {ticket.createdAt} • Last updated {ticket.updatedAt}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="leading-relaxed">{ticket.description}</p>

              <div className="space-y-1.5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                  <Sparkles className="size-3.5" />
                  <span>AI-Generated Issue Summary</span>
                </div>
                <p className="text-xs text-muted-foreground">{ticket.aiSummary}</p>
              </div>

              {ticket.troubleshootingHistory.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Previous AI Troubleshooting History
                  </p>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {ticket.troubleshootingHistory.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {ticket.attachments.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Attachments
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ticket.attachments.map((file) => (
                      <span
                        key={file}
                        className="inline-flex items-center gap-1.5 rounded-lg border bg-muted/40 px-3 py-1.5 text-xs"
                      >
                        <Paperclip className="size-3.5" />
                        <span>{file}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {ticket.resolutionSummary ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                    Resolution Summary
                  </p>
                  <p className="mt-1 text-muted-foreground">{ticket.resolutionSummary}</p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          {/* Communication Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="size-4" />
                <span>Communication Timeline</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {visibleTimeline.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      "rounded-xl border p-3.5 text-sm",
                      item.isInternalNote ? "border-amber-500/30 bg-amber-500/5" : "bg-muted/30"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 font-medium">
                        <span>{item.author}</span>
                        {item.isInternalNote ? (
                          <Badge variant="outline" className="text-[10px]">
                            Internal Engineer Note
                          </Badge>
                        ) : null}
                      </div>
                      <span className="text-muted-foreground">{item.timestamp}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {item.message}
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              <form onSubmit={handlePublicReply} className="space-y-3">
                <Label htmlFor="reply-box">Add Reply</Label>
                <Textarea
                  id="reply-box"
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write an update or question..."
                />
                <div className="flex justify-end">
                  <Button type="submit" size="sm">
                    <Send className="size-3.5" />
                    <span>Send Reply</span>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {canWriteInternalNotes ? (
            <Card className="border-amber-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Lock className="size-4 text-amber-500" />
                  <span>Engineer-Only Internal Notes</span>
                </CardTitle>
                <CardDescription className="text-xs">
                  Visible only to IT Support Engineers and Administrators.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddInternalNote} className="space-y-3">
                  <Textarea
                    rows={2}
                    value={internalNoteText}
                    onChange={(e) => setInternalNoteText(e.target.value)}
                    placeholder="Record diagnostic commands, switch ports, or escalation notes..."
                  />
                  <div className="flex justify-end">
                    <Button type="submit" variant="outline" size="sm">
                      Save Internal Note
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          ) : null}
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <User className="size-4" />
                <span>Employee &amp; Assignment</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Requester</span>
                <span className="font-medium">{ticket.requesterName}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Department</span>
                <span className="font-medium">{ticket.requesterDepartment}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium">{ticket.requesterEmail}</span>
              </div>
              <Separator />
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Assigned Team</span>
                <span className="font-medium">{ticket.assignedTeam}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Assigned Engineer</span>
                <span className="font-medium">{ticket.assignedEngineer ?? "Unassigned"}</span>
              </div>
            </CardContent>
          </Card>

          {canManageTicket ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Management Controls</CardTitle>
                <CardDescription className="text-xs">
                  Assign, reprioritise, update status, or resolve this ticket.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="space-y-1.5">
                  <Label htmlFor="manage-engineer">Assigned Engineer</Label>
                  <select
                    id="manage-engineer"
                    value={ticket.assignedEngineer ?? ""}
                    onChange={(e) => {
                      const next = e.target.value || undefined;
                      setTicket((prev) => ({
                        ...prev,
                        assignedEngineer: next,
                        status: next && prev.status === "Open" ? "Assigned" : prev.status,
                      }));
                      toast.info(next ? `Assigned to ${next}` : "Ticket unassigned");
                    }}
                    className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-xs"
                  >
                    <option value="">Unassigned</option>
                    <option value="Priya Nair">Priya Nair (Network)</option>
                    <option value="Marcus Vance">Marcus Vance (Workplace IT)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="manage-priority">Priority</Label>
                  <select
                    id="manage-priority"
                    value={ticket.priority}
                    onChange={(e) => {
                      const next = e.target.value as TicketPriority;
                      setTicket((prev) => ({ ...prev, priority: next }));
                      toast.info(`Priority changed to ${next}`);
                    }}
                    className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-xs"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="manage-status">Lifecycle Status</Label>
                  <select
                    id="manage-status"
                    value={ticket.status}
                    onChange={(e) => {
                      const next = e.target.value as TicketStatus;
                      setTicket((prev) => ({ ...prev, status: next }));
                      toast.info(`Status updated to ${next}`);
                    }}
                    className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-xs"
                  >
                    {LIFECYCLE_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="resolution-notes">Resolution Summary</Label>
                  <Textarea
                    id="resolution-notes"
                    rows={2}
                    value={resolutionDraft}
                    onChange={(e) => setResolutionDraft(e.target.value)}
                    placeholder="Document final fix before resolving..."
                  />
                </div>

                <div className="flex gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    className="flex-1"
                    onClick={() => setResolveConfirmOpen(true)}
                  >
                    Resolve Ticket
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setTicket((prev) => ({ ...prev, priority: "Critical" }));
                      toast.warning(`Ticket ${ticket.id} escalated to Critical`);
                    }}
                  >
                    Escalate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : null}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="size-4 text-indigo-500" />
                <span>Suggested Knowledge</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {suggestedArticles.length === 0 ? (
                <p className="text-xs text-muted-foreground">No linked runbooks.</p>
              ) : (
                suggestedArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={`${basePath}/knowledge/${article.id}`}
                    className="block rounded-lg border p-3 text-xs transition-colors hover:bg-muted/50"
                  >
                    <p className="font-semibold">{article.title}</p>
                    <p className="mt-1 text-muted-foreground">{article.sourceFile}</p>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={resolveConfirmOpen}
        onOpenChange={setResolveConfirmOpen}
        title={`Resolve ${ticket.id}?`}
        description="This marks the incident as Resolved and notifies the employee to confirm the fix."
        confirmLabel="Mark as Resolved"
        onConfirm={handleResolveConfirm}
      />
    </div>
  );
}
