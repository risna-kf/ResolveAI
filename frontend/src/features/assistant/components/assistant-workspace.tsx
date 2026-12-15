"use client";

import {
  Bot,
  Check,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  ImagePlus,
  MessageSquarePlus,
  Paperclip,
  Search,
  Send,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { DEMO_CONVERSATIONS, DEMO_KNOWLEDGE_ARTICLES } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";
import type { AssistantChatMessage, AssistantConversation } from "@/types/domain";

const SUGGESTED_QUESTIONS = [
  "My company VPN is not connecting. It shows error 809.",
  "My printer shows offline on the 2nd floor.",
  "Unrecognised internal legacy ERP error code 9921",
];

function buildSimulatedReply(query: string): AssistantChatMessage {
  const lower = query.toLowerCase();
  if (lower.includes("vpn") || lower.includes("809")) {
    const kb = DEMO_KNOWLEDGE_ARTICLES[0];
    return {
      id: `msg-${Date.now() + 1}`,
      role: "assistant",
      content:
        "Based on the VPN troubleshooting guide, this issue is usually caused by network connectivity or a blocked VPN port.",
      timestamp: "Just now",
      actionStatus: "Checked IT Help Guides",
      steps: [
        "Verify your internet connection is working outside the VPN.",
        "Restart the corporate VPN application.",
        "Confirm your VPN server is set to vpn-gateway.internal.",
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
        "Office printers usually appear offline if your laptop is on Guest Wi-Fi instead of Corp-Internal.",
      timestamp: "Just now",
      actionStatus: "Checked IT Help Guides",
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

  if (lower.includes("mfa") || lower.includes("phone") || lower.includes("sso")) {
    const kb = DEMO_KNOWLEDGE_ARTICLES[4];
    return {
      id: `msg-${Date.now() + 1}`,
      role: "assistant",
      content:
        "When you switch to a new phone, IT Support needs to issue a fresh MFA setup link after verifying your account.",
      timestamp: "Just now",
      actionStatus: "Checked IT Help Guides",
      steps: [
        "Keep your employee badge or ID ready for quick verification.",
        "Approve creating a ticket below so Identity Support can send your new QR link.",
      ],
      sources: [
        {
          articleId: kb.id,
          title: kb.title,
          sourceFile: kb.sourceFile,
          pageLabel: "Section 3",
          excerpt: kb.summary,
        },
      ],
      suggestedTicket: {
        subject: "MFA re-enrollment needed for new phone",
        category: "Account & Access",
        priority: "High",
        assignedTeam: "Identity & Access",
        summary: query,
      },
    };
  }

  return {
    id: `msg-${Date.now() + 1}`,
    role: "assistant",
    content:
      "I couldn't find a matching help guide for this issue. Would you like me to create a support ticket so an IT engineer can help?",
    timestamp: "Just now",
    actionStatus: "No matching guide found",
    sources: [],
    suggestedTicket: {
      subject: query.slice(0, 80),
      category: "Other",
      priority: "Medium",
      assignedTeam: "Workplace IT",
      summary: query,
    },
  };
}

interface AssistantWorkspaceProps {
  initialConversationId?: string;
  initialQuery?: string;
}

export function AssistantWorkspace({
  initialConversationId,
  initialQuery,
}: AssistantWorkspaceProps) {
  const [conversations, setConversations] = useState<AssistantConversation[]>(() => {
    if (initialQuery && initialQuery.trim().length > 0) {
      const q = initialQuery.trim();
      const seededConv: AssistantConversation = {
        id: "conv-quick-start",
        title: q.slice(0, 42),
        category: "Other",
        updatedAt: "Just now",
        status: "Active",
        relatedTicketIds: [],
        messages: [
          {
            id: "msg-qs-user",
            role: "user",
            content: q,
            timestamp: "Just now",
          },
          buildSimulatedReply(q),
        ],
      };
      return [seededConv, ...DEMO_CONVERSATIONS];
    }
    return DEMO_CONVERSATIONS;
  });

  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialQuery && initialQuery.trim().length > 0) {
      return "conv-quick-start";
    }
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

  const activeDraft = latestAssistantMessage?.suggestedTicket;
  const approvedTicketId = approvedTickets[activeConversation.id];
  const isDraftDismissed = dismissedDrafts[activeConversation.id];

  const handleNewChat = () => {
    const newId = `conv-new-${Date.now()}`;
    const newConv: AssistantConversation = {
      id: newId,
      title: "New Help Chat",
      category: "Other",
      updatedAt: "Just now",
      status: "Active",
      relatedTicketIds: [],
      messages: [
        {
          id: `msg-welcome-${Date.now()}`,
          role: "assistant",
          content:
            "Hi! Tell me what isn't working or attach a screenshot, and I'll walk you through the fix.",
          timestamp: "Just now",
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
      toast.info("Screenshot attached", {
        description: `${file.name} will be included with your next message.`,
      });
    }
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
      prev.map((conv) =>
        conv.id !== activeConversation.id
          ? conv
          : {
              ...conv,
              title: conv.title === "New Help Chat" ? trimmed.slice(0, 42) : conv.title,
              updatedAt: "Just now",
              messages: [...conv.messages, userMsg, replyMsg],
            }
      )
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
        ? "Glad that worked! No support ticket needed."
        : "Got it — you can create an IT Support ticket below."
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
      description: "Your conversation summary was sent to IT Support.",
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            AI Support Assistant
          </h1>
          <p className="text-sm text-muted-foreground">
            Get instant troubleshooting steps or create a support ticket when you need a technician.
          </p>
        </div>

        <Button type="button" onClick={handleNewChat}>
          <MessageSquarePlus className="size-4" />
          <span>New conversation</span>
        </Button>
      </div>

      {/* Clean 2-Column Layout: Left History / Main Conversation */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Simple Past Chats */}
        <aside className="flex flex-col gap-3 rounded-xl border border-border bg-surface-lowest p-4 lg:col-span-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search chats..."
              aria-label="Search conversations"
              className="w-full rounded-lg border border-input bg-surface-low py-1.5 pr-3 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            {filteredConversations.map((conv) => {
              const selected = conv.id === activeConversation.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedId(conv.id)}
                  className={cn(
                    "flex flex-col rounded-lg px-3 py-2 text-left transition-colors",
                    selected ? "bg-primary/10 text-primary" : "hover:bg-muted"
                  )}
                >
                  <span className="truncate text-xs font-semibold">{conv.title}</span>
                  <span className="text-[11px] text-muted-foreground">{conv.updatedAt}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main: Clean Conversational Workspace */}
        <section
          aria-label="Troubleshooting conversation"
          className="flex flex-col rounded-xl border border-border bg-surface-lowest lg:col-span-9"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Bot className="size-4" />
              </span>
              <span className="text-sm font-semibold">{activeConversation.title}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              {approvedTicketId ? `Ticket ${approvedTicketId} created` : activeConversation.status}
            </span>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-5 p-5">
            {activeConversation.messages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} className="flex flex-col items-end gap-1">
                  <div className="max-w-xl space-y-2 rounded-2xl bg-primary px-4 py-3 text-sm text-primary-foreground">
                    <p>{msg.content}</p>
                    {msg.attachmentName ? (
                      <div className="flex items-center gap-2 rounded-lg bg-black/15 px-2.5 py-1.5 text-xs">
                        <ImageIcon className="size-3.5 shrink-0" />
                        <span>{msg.attachmentName}</span>
                      </div>
                    ) : null}
                  </div>
                  <span className="text-[11px] text-muted-foreground">{msg.timestamp}</span>
                </div>
              ) : (
                <div key={msg.id} className="flex flex-col items-start gap-1">
                  <div className="w-full max-w-2xl space-y-3 rounded-2xl border border-border bg-surface-low/60 p-4 text-sm">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold">ResolveAI</span>
                      {msg.actionStatus ? (
                        <span className="text-muted-foreground">{msg.actionStatus}</span>
                      ) : null}
                    </div>

                    <p className="leading-relaxed">{msg.content}</p>

                    {msg.steps && msg.steps.length > 0 ? (
                      <ol className="list-inside list-decimal space-y-1.5 rounded-lg border border-border bg-surface-lowest p-3 text-xs leading-relaxed">
                        {msg.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    ) : null}

                    {msg.sources && msg.sources.length > 0 ? (
                      <Link
                        href={`/employee/knowledge/${msg.sources[0].articleId}`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-lowest px-3 py-2 text-xs transition-colors hover:border-primary"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <FileText className="size-3.5 text-primary" />
                          <span>
                            Source: {msg.sources[0].sourceFile} ({msg.sources[0].pageLabel})
                          </span>
                        </span>
                        <span className="text-primary">Read guide</span>
                      </Link>
                    ) : null}

                    {msg.sources !== undefined ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                        <span className="text-muted-foreground">Did this solve your issue?</span>
                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant={msg.feedback === "helpful" ? "default" : "outline"}
                            size="xs"
                            onClick={() => handleFeedback(msg.id, "helpful")}
                          >
                            <ThumbsUp className="size-3" />
                            <span>Yes, fixed</span>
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
                  <span className="text-[11px] text-muted-foreground">{msg.timestamp}</span>
                </div>
              )
            )}

            {/* Simple Human-Approved Ticket Creation Card */}
            {approvedTicketId ? (
              <div className="max-w-2xl rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm dark:border-emerald-900 dark:bg-emerald-950/40">
                <div className="flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="size-4" />
                  <span>Demo ticket {approvedTicketId} created</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Your troubleshooting summary has been sent to IT Support.
                </p>
                <div className="mt-3">
                  <Link
                    href="/employee/tickets"
                    className={buttonVariants({ variant: "outline", size: "xs" })}
                  >
                    View My Tickets
                  </Link>
                </div>
              </div>
            ) : activeDraft && !isDraftDismissed ? (
              <div className="max-w-2xl space-y-3 rounded-xl border border-border bg-surface-lowest p-4 shadow-xs">
                <div>
                  <p className="text-sm font-semibold">Need an IT engineer to take a look?</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    We&apos;ve prepared a support request with your chat details so you don&apos;t
                    have to re-type anything.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-lg bg-surface-low p-3 text-xs">
                  <div>
                    <span className="block text-muted-foreground">Category</span>
                    <span className="font-semibold">{activeDraft.category}</span>
                  </div>
                  <div>
                    <span className="block text-muted-foreground">Priority</span>
                    <span className="font-semibold">{activeDraft.priority}</span>
                  </div>
                  <div>
                    <span className="block text-muted-foreground">Team</span>
                    <span className="font-semibold">{activeDraft.assignedTeam}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button type="button" size="sm" onClick={handleApproveTicket}>
                    <Check className="size-4" />
                    <span>Approve ticket creation</span>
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
                    Keep troubleshooting
                  </Button>
                </div>
              </div>
            ) : null}
          </div>

          {/* Clean Composer */}
          <form
            onSubmit={handleSendMessage}
            className="flex flex-col gap-2.5 border-t border-border bg-surface-low/50 p-4"
          >
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setDraftPrompt(q)}
                  className="rounded-full border border-border bg-surface-lowest px-3 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>

            {attachmentName ? (
              <div className="flex items-center justify-between rounded-lg border border-border bg-surface-lowest px-3 py-1.5 text-xs">
                <span className="flex items-center gap-1.5">
                  <Paperclip className="size-3.5 text-primary" />
                  <span>{attachmentName}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setAttachmentName(null)}
                  aria-label="Remove screenshot"
                >
                  <X className="size-3.5 text-muted-foreground" />
                </button>
              </div>
            ) : null}

            <div className="flex items-center gap-2">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleAttachmentChange}
                />
                <span
                  className={buttonVariants({ variant: "outline", size: "icon" })}
                  title="Attach screenshot"
                >
                  <ImagePlus className="size-4" />
                </span>
              </label>

              <input
                type="text"
                value={draftPrompt}
                onChange={(e) => setDraftPrompt(e.target.value)}
                placeholder="Type your message..."
                aria-label="Assistant message input"
                className="h-9 flex-1 rounded-lg border border-input bg-surface-lowest px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />

              <Button type="submit" size="sm" className="h-9 px-4">
                <span>Send</span>
                <Send className="size-3.5" />
              </Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
