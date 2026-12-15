"use client";

import {
  Bot,
  CheckCircle2,
  FileText,
  ImagePlus,
  MessageSquarePlus,
  Paperclip,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Ticket,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { DEMO_CONVERSATIONS, DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";
import type { AssistantChatMessage, AssistantConversation } from "@/types/domain";

const SUGGESTED_QUESTIONS = [
  "My company VPN is not connecting. It shows error 809.",
  "My printer shows offline on the 2nd floor.",
  "Unrecognised internal legacy ERP error code 9921",
];

interface AssistantWorkspaceProps {
  initialConversationId?: string;
}

export function AssistantWorkspace({ initialConversationId }: AssistantWorkspaceProps) {
  const [conversations, setConversations] = useState<AssistantConversation[]>(DEMO_CONVERSATIONS);
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (
      initialConversationId &&
      DEMO_CONVERSATIONS.some((conv) => conv.id === initialConversationId)
    ) {
      return initialConversationId;
    }
    return DEMO_CONVERSATIONS[0].id;
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [draftPrompt, setDraftPrompt] = useState("");
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [approvedTickets, setApprovedTickets] = useState<Record<string, string>>({});
  const [dismissedDrafts, setDismissedDrafts] = useState<Record<string, boolean>>({});

  const activeConversation =
    conversations.find((item) => item.id === selectedId) ?? conversations[0];

  const filteredConversations = conversations.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const latestAssistantMessage = [...activeConversation.messages]
    .reverse()
    .find((msg) => msg.role === "assistant");

  const activeSources = latestAssistantMessage?.sources ?? [];
  const activeDraft = latestAssistantMessage?.suggestedTicket;
  const approvedTicketId = approvedTickets[activeConversation.id];
  const isDraftDismissed = dismissedDrafts[activeConversation.id];

  const handleNewChat = () => {
    const newId = `conv-new-${Date.now()}`;
    const newConv: AssistantConversation = {
      id: newId,
      title: "New Troubleshooting Session",
      category: "Other",
      updatedAt: "Just now",
      status: "Active",
      relatedTicketIds: [],
      messages: [
        {
          id: `msg-welcome-${Date.now()}`,
          role: "assistant",
          content:
            "Describe your technical issue or attach an error screenshot. I will search authorised IT knowledge and guide you step by step.",
          timestamp: "Just now",
          actionStatus: "Ready • Authorised enterprise knowledge connected (preview)",
        },
      ],
    };
    setConversations((prev) => [newConv, ...prev]);
    setSelectedId(newId);
    setDraftPrompt("");
    setAttachmentName(null);
  };

  const handleAttachmentChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
      toast.info("Screenshot attached (preview)", {
        description: `${file.name} will be analysed via Gemini multimodal API in Phase 06.`,
      });
    }
  };

  const buildSimulatedReply = (query: string): AssistantChatMessage => {
    const lower = query.toLowerCase();
    if (lower.includes("vpn") || lower.includes("809")) {
      const kb = DEMO_KNOWLEDGE_ARTICLES[0];
      return {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content:
          "Based on the VPN troubleshooting guide, this issue may be related to network connectivity or VPN configuration.",
        timestamp: "Just now",
        actionStatus: "Searched knowledge base • Prepared support ticket option",
        steps: [
          "Verify your internet connection.",
          "Restart the VPN application.",
          "Check the approved VPN server settings.",
        ],
        sources: [
          {
            articleId: kb.id,
            title: kb.title,
            sourceFile: kb.sourceFile,
            pageLabel: "Page 4",
            excerpt: kb.content[2],
          },
        ],
        suggestedTicket: {
          subject: "VPN connection failure with Error 809",
          category: "Network",
          priority: "Medium",
          assignedTeam: "Network Support",
          summary: query,
        },
      };
    }

    if (lower.includes("printer") || lower.includes("print")) {
      const kb = DEMO_KNOWLEDGE_ARTICLES[3];
      return {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content:
          "FollowMe-Print usually appears offline when your workstation is connected to Guest Wi-Fi instead of Corp-Internal.",
        timestamp: "Just now",
        actionStatus: "Searched knowledge base",
        steps: kb.content,
        sources: [
          {
            articleId: kb.id,
            title: kb.title,
            sourceFile: kb.sourceFile,
            pageLabel: "Page 2",
            excerpt: kb.summary,
          },
        ],
        suggestedTicket: {
          subject: "Office printer queue unreachable",
          category: "Hardware",
          priority: "Low",
          assignedTeam: "Workplace IT",
          summary: query,
        },
      };
    }

    // AI fallback state (Section 12)
    return {
      id: `msg-${Date.now() + 1}`,
      role: "assistant",
      content:
        "No relevant knowledge was found in authorised internal documents for this specific issue. Please share additional details or approve creating a ticket for human IT Support.",
      timestamp: "Just now",
      actionStatus: "No matching knowledge found • Offering human support",
      sources: [],
      suggestedTicket: {
        subject: query.slice(0, 80),
        category: "Other",
        priority: "Medium",
        assignedTeam: "Workplace IT",
        summary: `Escalated from AI fallback: ${query}`,
      },
    };
  };

  const handleSendMessage = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = draftPrompt.trim();
    if (!trimmed) {
      return;
    }

    const userMsg: AssistantChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: "Just now",
      attachmentName: attachmentName ?? undefined,
    };

    const replyMsg = buildSimulatedReply(trimmed);

    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id !== activeConversation.id) {
          return conv;
        }
        return {
          ...conv,
          title: conv.title === "New Troubleshooting Session" ? trimmed.slice(0, 42) : conv.title,
          updatedAt: "Just now",
          messages: [...conv.messages, userMsg, replyMsg],
        };
      })
    );
    setDraftPrompt("");
    setAttachmentName(null);
  };

  const handleFeedback = (messageId: string, feedback: "helpful" | "not_helpful") => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id !== activeConversation.id
          ? conv
          : {
              ...conv,
              messages: conv.messages.map((msg) =>
                msg.id === messageId ? { ...msg, feedback } : msg
              ),
            }
      )
    );
    toast.success(
      feedback === "helpful"
        ? "Marked helpful — thank you for confirming."
        : "Feedback recorded — you can escalate to IT Support on the right panel."
    );
  };

  const handleApproveTicket = () => {
    const newTicketId = "RA-1043";
    setApprovedTickets((prev) => ({ ...prev, [activeConversation.id]: newTicketId }));
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversation.id
          ? {
              ...conv,
              status: "Escalated",
              relatedTicketIds: Array.from(new Set([...conv.relatedTicketIds, newTicketId])),
            }
          : conv
      )
    );
    toast.success(`Demo ticket ${newTicketId} created`, {
      description: "Approved troubleshooting history has been packaged for IT Support.",
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        badge="Core Innovation • Preview"
        title="AI Support Assistant"
        description="Three-panel troubleshooting workspace with multimodal screenshot input, RAG citations, and human-approved ticket creation."
        actions={
          <Button type="button" onClick={handleNewChat}>
            <MessageSquarePlus className="size-4" />
            <span>New conversation</span>
          </Button>
        }
      />

      <IllustrativeBanner message="Interactive UI concept using demonstration RAG sources. Live Gemini API, pgvector search, and LangGraph ticket tools connect in Phases 06–08." />

      <div className="grid gap-4 xl:grid-cols-12">
        {/* Left Panel: Conversation History */}
        <Card className="xl:col-span-3 flex flex-col">
          <CardHeader className="space-y-3 pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Conversations</CardTitle>
              <Badge variant="secondary">{filteredConversations.length}</Badge>
            </div>
            <div className="relative">
              <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search history..."
                aria-label="Search conversations"
                className="pl-8"
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-2">
            {filteredConversations.length === 0 ? (
              <EmptyState
                title="No conversations found"
                description="Try another keyword or start a new troubleshooting chat."
              />
            ) : (
              filteredConversations.map((conv) => {
                const isSelected = conv.id === activeConversation.id;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setSelectedId(conv.id)}
                    className={cn(
                      "w-full rounded-lg border p-3 text-left transition-colors",
                      isSelected ? "border-primary bg-primary/8" : "border-border hover:bg-muted/60"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium">{conv.title}</span>
                      <Badge variant="outline" className="shrink-0 text-[10px]">
                        {conv.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {conv.category} • {conv.updatedAt}
                    </p>
                  </button>
                );
              })
            )}
          </CardContent>
        </Card>

        {/* Centre Panel: Chat Workspace */}
        <Card className="xl:col-span-6 flex flex-col">
          <CardHeader className="border-b py-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bot className="size-4" />
                </span>
                <div>
                  <CardTitle className="text-base">{activeConversation.title}</CardTitle>
                  <CardDescription className="text-xs">
                    Grounded in authorised organisational documents
                  </CardDescription>
                </div>
              </div>
              <Badge variant="outline">{activeConversation.category}</Badge>
            </div>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-4">
            <div className="space-y-4">
              {activeConversation.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "space-y-2 rounded-xl p-4 text-sm",
                    msg.role === "user"
                      ? "ml-auto max-w-[85%] bg-primary text-primary-foreground"
                      : "border bg-muted/35"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-xs opacity-80">
                    <span className="font-medium">
                      {msg.role === "user" ? "Employee" : "ResolveAI"}
                    </span>
                    <span>{msg.timestamp}</span>
                  </div>

                  {msg.actionStatus ? (
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                      <Sparkles className="size-3" />
                      <span>{msg.actionStatus}</span>
                    </div>
                  ) : null}

                  <p className="leading-relaxed">{msg.content}</p>

                  {msg.attachmentName ? (
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-black/15 px-2.5 py-1 text-xs">
                      <Paperclip className="size-3.5" />
                      <span>{msg.attachmentName}</span>
                    </div>
                  ) : null}

                  {msg.steps && msg.steps.length > 0 ? (
                    <ul className="space-y-1.5 rounded-lg border bg-background p-3 text-xs">
                      {msg.steps.map((step) => (
                        <li key={step} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-indigo-500" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {msg.role === "assistant" && msg.sources !== undefined ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-xs text-muted-foreground">
                        Was this guidance helpful?
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant={msg.feedback === "helpful" ? "default" : "outline"}
                          size="xs"
                          onClick={() => handleFeedback(msg.id, "helpful")}
                        >
                          <ThumbsUp className="size-3" />
                          <span>Problem solved</span>
                        </Button>
                        <Button
                          type="button"
                          variant={msg.feedback === "not_helpful" ? "secondary" : "outline"}
                          size="xs"
                          onClick={() => handleFeedback(msg.id, "not_helpful")}
                        >
                          <ThumbsDown className="size-3" />
                          <span>Still need help</span>
                        </Button>
                      </div>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t pt-4">
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setDraftPrompt(q)}
                    className="rounded-full border bg-muted/40 px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {attachmentName ? (
                <div className="flex items-center justify-between rounded-lg border bg-muted/40 px-3 py-1.5 text-xs">
                  <span className="flex items-center gap-1.5">
                    <ImagePlus className="size-3.5 text-indigo-500" />
                    <span>Attached screenshot: {attachmentName}</span>
                  </span>
                  <button
                    type="button"
                    aria-label="Remove attachment"
                    onClick={() => setAttachmentName(null)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              ) : null}

              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleAttachmentChange}
                  />
                  <span
                    className={buttonVariants({ variant: "outline", size: "icon" })}
                    title="Attach error screenshot"
                  >
                    <ImagePlus className="size-4" />
                  </span>
                </label>

                <Input
                  value={draftPrompt}
                  onChange={(e) => setDraftPrompt(e.target.value)}
                  placeholder="Describe your technical issue..."
                  aria-label="Assistant message input"
                />

                <Button type="submit" size="icon" aria-label="Send message">
                  <Send className="size-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* Right Panel: Retrieved Sources, Approval Card & Related Tickets */}
        <div className="space-y-4 xl:col-span-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="size-4 text-indigo-500" />
                <span>Retrieved Sources</span>
              </CardTitle>
              <CardDescription className="text-xs">
                Enterprise RAG citations backing the current response.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeSources.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No authorised knowledge chunk matched this query.
                </p>
              ) : (
                activeSources.map((src) => (
                  <div
                    key={src.articleId}
                    className="space-y-1.5 rounded-lg border bg-muted/30 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">{src.sourceFile}</span>
                      <Badge variant="outline" className="text-[10px]">
                        {src.pageLabel}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{src.excerpt}</p>
                    <Link
                      href={`/employee/knowledge/${src.articleId}`}
                      className="inline-block text-xs font-medium text-primary hover:underline"
                    >
                      Open full article
                    </Link>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Human-in-the-loop Ticket Approval Card */}
          <Card className="border-indigo-500/25">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="size-4 text-emerald-500" />
                <span>Suggested Action</span>
              </CardTitle>
              <CardDescription className="text-xs">
                LangGraph requires your approval before creating a ticket.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {approvedTicketId ? (
                <div className="space-y-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="size-4" />
                    <span>Demo ticket {approvedTicketId} created</span>
                  </div>
                  <p className="text-muted-foreground">
                    Troubleshooting summary and sources attached for IT Support.
                  </p>
                  <Link
                    href="/employee/tickets"
                    className={buttonVariants({ variant: "outline", size: "xs" })}
                  >
                    View My Tickets
                  </Link>
                </div>
              ) : activeDraft && !isDraftDismissed ? (
                <div className="space-y-3 text-xs">
                  <div className="space-y-1.5 rounded-lg border bg-muted/30 p-3">
                    <div className="flex justify-between gap-2">
                      <span className="text-muted-foreground">Category</span>
                      <span className="font-medium">{activeDraft.category}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between gap-2">
                      <span className="text-muted-foreground">Priority</span>
                      <span className="font-medium">{activeDraft.priority}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between gap-2">
                      <span className="text-muted-foreground">Assigned team</span>
                      <span className="font-medium">{activeDraft.assignedTeam}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      className="flex-1"
                      onClick={handleApproveTicket}
                    >
                      Approve ticket creation
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setDismissedDrafts((prev) => ({
                          ...prev,
                          [activeConversation.id]: true,
                        }))
                      }
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  No escalation pending. Send a message if you still need IT Support assistance.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Ticket className="size-4 text-muted-foreground" />
                <span>Related Tickets</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {activeConversation.relatedTicketIds.length === 0 ? (
                <p className="text-xs text-muted-foreground">No linked tickets yet.</p>
              ) : (
                activeConversation.relatedTicketIds.map((ticketId) => (
                  <Link
                    key={ticketId}
                    href={`/employee/tickets/${ticketId}`}
                    className="flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium hover:bg-muted/60"
                  >
                    <span>{ticketId}</span>
                    <span className="text-primary">Inspect</span>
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
