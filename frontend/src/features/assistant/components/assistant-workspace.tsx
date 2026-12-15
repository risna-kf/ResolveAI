"use client";

import {
  Bot,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  ImagePlus,
  MessageSquarePlus,
  Paperclip,
  Search,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Ticket,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { buttonVariants } from "@/components/ui/button";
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
            "Describe your technical issue or attach an error screenshot. I will search authorised IT manuals and guide you step by step.",
          timestamp: "Just now",
          actionStatus: "Ready • Authorised knowledge connected (preview)",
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
        actionStatus: "RAG + Multimodal • Searching knowledge base",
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
        actionStatus: "Searching knowledge base",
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

    return {
      id: `msg-${Date.now() + 1}`,
      role: "assistant",
      content:
        "No relevant knowledge was found in authorised internal documents for this issue. Please share additional details or approve creating a ticket for human IT Support.",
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
      prev.map((conv) =>
        conv.id !== activeConversation.id
          ? conv
          : {
              ...conv,
              title:
                conv.title === "New Troubleshooting Session" ? trimmed.slice(0, 42) : conv.title,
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
        ? "Thank you for confirming — problem solved."
        : "Feedback recorded — approve ticket creation to escalate to IT Support."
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
      description: "Troubleshooting history packaged for IT Support.",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header matching Stitch zip1 */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-heading text-[28px] leading-[34px] font-semibold tracking-tight">
              AI Support Assistant
            </h1>
            <span className="hidden items-center gap-1.5 rounded-sm border border-border bg-surface-low px-2 py-0.5 text-[11px] font-semibold text-muted-foreground sm:inline-flex">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>Gemini + RAG Active</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Document-grounded troubleshooting with multimodal error analysis and ticket escalation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/employee/tickets/new"
            className={buttonVariants({ variant: "outline", className: "rounded-sm" })}
          >
            <Ticket className="size-4" />
            <span>Create ticket</span>
          </Link>
          <button
            type="button"
            onClick={handleNewChat}
            className="inline-flex items-center gap-1.5 rounded-sm bg-coral px-3.5 py-2 text-[13px] font-semibold text-coral-foreground transition-opacity hover:opacity-90"
          >
            <MessageSquarePlus className="size-4" />
            <span>New conversation</span>
          </button>
        </div>
      </div>

      <IllustrativeBanner message="Static & interactive concept matching Master Guide Section 05.2. Concise action statuses are shown instead of internal model reasoning." />

      {/* Main Conversational & Context Split matching Stitch zip1 */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left 8 Cols: Active Chat Thread & Composer */}
        <section
          aria-label="Troubleshooting conversation"
          className="flex flex-col rounded-md border border-border bg-surface-lowest lg:col-span-8"
        >
          {/* Session Header Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-low px-5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-muted-foreground">
                SESSION #{activeConversation.id.toUpperCase()}
              </span>
              <span className="text-xs font-semibold">{activeConversation.title}</span>
            </div>
            <span className="rounded-sm bg-[#422006] px-2 py-0.5 text-[11px] font-semibold text-[#FDE68A]">
              {approvedTicketId ? `Ticket ${approvedTicketId} created` : "Awaiting approval"}
            </span>
          </div>

          {/* Messages Feed */}
          <div className="flex flex-col gap-5 p-5">
            {activeConversation.messages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} className="flex flex-col items-end gap-1">
                  <div className="flex max-w-xl flex-col gap-2 rounded-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                    <p>{msg.content}</p>
                    {msg.attachmentName ? (
                      <div className="flex items-center gap-2 rounded-sm border border-white/15 bg-black/20 px-2.5 py-1.5 font-mono text-[11px]">
                        <ImageIcon className="size-4 shrink-0" />
                        <span>{msg.attachmentName}</span>
                        <span className="ml-auto font-sans text-[11px] opacity-85">Analyzed</span>
                      </div>
                    ) : null}
                  </div>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    Alex Rivera • {msg.timestamp}
                  </span>
                </div>
              ) : (
                <div key={msg.id} className="flex flex-col items-start gap-1">
                  <div className="flex w-full max-w-2xl flex-col gap-3 rounded-md border border-border bg-surface-low p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex size-6 items-center justify-center rounded-sm bg-coral-container text-coral-container-foreground">
                        <Bot className="size-3.5" />
                      </span>
                      <span className="text-[13px] font-semibold">ResolveAI Assistant</span>
                      {msg.actionStatus ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                          <Sparkles className="size-3 text-coral" />
                          <span>{msg.actionStatus}</span>
                        </span>
                      ) : null}
                    </div>

                    <p className="text-sm leading-relaxed">{msg.content}</p>

                    {msg.steps && msg.steps.length > 0 ? (
                      <ol className="flex list-inside list-decimal flex-col gap-1 text-sm text-muted-foreground">
                        {msg.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    ) : null}

                    {msg.sources && msg.sources.length > 0 ? (
                      <div className="flex items-center justify-between gap-2 rounded-sm border border-border bg-surface-lowest px-3 py-2">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">
                            {msg.sources[0].sourceFile}
                          </p>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {msg.sources[0].pageLabel} • Sample knowledge document
                          </p>
                        </div>
                        <Link
                          href={`/employee/knowledge/${msg.sources[0].articleId}`}
                          className="shrink-0 font-mono text-[11px] text-emerald-400 hover:underline"
                        >
                          Open source
                        </Link>
                      </div>
                    ) : null}

                    {msg.sources !== undefined ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 text-xs">
                        <span className="text-muted-foreground">Problem solved?</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleFeedback(msg.id, "helpful")}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-sm border px-2 py-1 font-semibold transition-colors",
                              msg.feedback === "helpful"
                                ? "border-emerald-500/50 bg-[#0B3B24] text-[#86EFAC]"
                                : "border-border bg-surface-lowest text-muted-foreground hover:text-foreground"
                            )}
                          >
                            <ThumbsUp className="size-3" />
                            <span>Yes, solved</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFeedback(msg.id, "not_helpful")}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-sm border px-2 py-1 font-semibold transition-colors",
                              msg.feedback === "not_helpful"
                                ? "border-coral bg-coral-container text-coral-container-foreground"
                                : "border-border bg-surface-lowest text-muted-foreground hover:text-foreground"
                            )}
                          >
                            <ThumbsDown className="size-3" />
                            <span>Still need help</span>
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    ResolveAI • {msg.timestamp}
                  </span>
                </div>
              )
            )}

            {/* Agentic Human-in-the-Loop Escalation Card matching Stitch zip1 */}
            {approvedTicketId ? (
              <div className="flex flex-col items-start gap-1">
                <article className="w-full max-w-2xl rounded-md border border-emerald-500/50 bg-[#0B3B24]/30 p-4 text-sm">
                  <div className="flex items-center gap-2 font-semibold text-emerald-400">
                    <CheckCircle2 className="size-4" />
                    <span>Demo ticket {approvedTicketId} created</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Your troubleshooting history and citation context were routed to Network
                    Support.
                  </p>
                  <div className="mt-3">
                    <Link
                      href="/employee/tickets"
                      className={buttonVariants({
                        variant: "outline",
                        size: "xs",
                        className: "rounded-sm",
                      })}
                    >
                      View My Tickets
                    </Link>
                  </div>
                </article>
              </div>
            ) : activeDraft && !isDraftDismissed ? (
              <div className="flex flex-col items-start gap-1">
                <article className="flex w-full max-w-2xl flex-col gap-3 rounded-md border border-coral bg-surface-lowest p-4">
                  <header className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ClipboardCheck className="size-[18px] text-coral" />
                      <h2 className="font-heading text-base font-semibold">
                        Approve support ticket creation?
                      </h2>
                    </div>
                    <span className="font-mono text-[11px] text-coral">LangGraph Tool</span>
                  </header>

                  <p className="text-xs text-muted-foreground">
                    Still need help? Create a ticket and send your troubleshooting history to the IT
                    support team.
                  </p>

                  <div className="grid grid-cols-2 gap-3 rounded-sm border border-border bg-surface-low p-3 sm:grid-cols-4">
                    <div>
                      <span className="block text-[11px] font-semibold text-muted-foreground">
                        Ticket ID
                      </span>
                      <span className="font-mono text-[13px] tabular-nums">RA-1043</span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-muted-foreground">
                        Priority
                      </span>
                      <span className="text-xs font-semibold text-amber-400">
                        {activeDraft.priority}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-muted-foreground">
                        Assigned team
                      </span>
                      <span className="text-xs font-semibold">{activeDraft.assignedTeam}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-muted-foreground">
                        Category
                      </span>
                      <span className="text-xs font-semibold text-sky-400">
                        {activeDraft.category}
                      </span>
                    </div>
                  </div>

                  <footer className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleApproveTicket}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3.5 py-2 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <Check className="size-4" />
                      <span>Approve ticket creation</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDismissedDrafts((prev) => ({
                          ...prev,
                          [activeConversation.id]: true,
                        }))
                      }
                      className="inline-flex items-center rounded-sm border border-border bg-surface-lowest px-3.5 py-2 text-[13px] font-semibold hover:bg-surface-low"
                    >
                      Cancel
                    </button>
                  </footer>
                </article>
              </div>
            ) : null}
          </div>

          {/* Composer Bar */}
          <form
            onSubmit={handleSendMessage}
            className="flex flex-col gap-2.5 border-t border-border bg-surface-low p-4"
          >
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setDraftPrompt(q)}
                  className="rounded-sm border border-border bg-surface-lowest px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>

            {attachmentName ? (
              <div className="flex items-center justify-between rounded-sm border border-border bg-surface-lowest px-3 py-1.5 text-xs">
                <span className="flex items-center gap-1.5 font-mono text-[11px]">
                  <Paperclip className="size-3.5 text-coral" />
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

            <div className="flex items-end gap-2">
              <textarea
                rows={2}
                value={draftPrompt}
                onChange={(e) => setDraftPrompt(e.target.value)}
                placeholder="Ask a follow-up question or describe another issue..."
                aria-label="Assistant message input"
                className="flex-1 resize-none rounded-sm border border-border bg-surface-lowest px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-sm bg-primary px-4 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Send</span>
                <Send className="size-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border bg-surface-lowest px-2.5 py-1 text-xs font-medium hover:text-foreground">
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleAttachmentChange}
                  />
                  <ImagePlus className="size-3.5" />
                  <span>Attach screenshot</span>
                </label>
                <span className="hidden sm:inline">Multimodal PNG/JPG supported</span>
              </div>
              <span className="font-mono text-[11px]">Grounded in authorised manuals</span>
            </div>
          </form>
        </section>

        {/* Right 4 Cols: Agentic Pipeline Stepper, Retrieved Sources & Recent Sessions */}
        <aside aria-label="AI context inspector" className="flex flex-col gap-6 lg:col-span-4">
          <section className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold">Agentic pipeline</h2>
              <span className="font-mono text-[11px] text-coral">LangGraph</span>
            </div>

            <ol className="flex flex-col gap-2 border-l-2 border-border pl-4 text-xs">
              <li className="flex items-center justify-between gap-2">
                <span className="font-medium">1. Classify &amp; OCR</span>
                <span className="font-mono text-[11px] text-emerald-400">Done</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="font-medium">2. RAG Retrieve</span>
                <span className="font-mono text-[11px] text-emerald-400">Done</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="font-medium">3. Troubleshoot</span>
                <span className="font-mono text-[11px] text-emerald-400">Done</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="font-medium text-coral">4. Human approval</span>
                <span className="font-mono text-[11px] text-amber-400">
                  {approvedTicketId ? "Approved" : "Pending"}
                </span>
              </li>
            </ol>

            <dl className="divide-y divide-border border-t border-border pt-2 text-xs">
              <div className="flex items-center justify-between py-1.5">
                <dt className="text-muted-foreground">Category</dt>
                <dd className="font-semibold">{activeConversation.category}</dd>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <dt className="text-muted-foreground">Related tickets</dt>
                <dd className="font-mono text-[11px]">
                  {activeConversation.relatedTicketIds.length > 0
                    ? activeConversation.relatedTicketIds.join(", ")
                    : "None"}
                </dd>
              </div>
            </dl>
          </section>

          <section className="flex flex-col gap-3 rounded-md border border-border bg-surface-lowest p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold">Retrieved sources</h2>
              <span className="font-mono text-[11px] text-muted-foreground">
                {activeSources.length} cited
              </span>
            </div>
            {activeSources.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No matching authorised source found for this query.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {activeSources.map((src) => (
                  <Link
                    key={src.articleId}
                    href={`/employee/knowledge/${src.articleId}`}
                    className="flex flex-col gap-1 rounded-sm border border-border bg-surface-low p-3 transition-colors hover:border-primary"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold">{src.sourceFile}</span>
                      <span className="font-mono text-[11px] text-emerald-400">
                        {src.pageLabel}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{src.excerpt}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="flex flex-col gap-3 rounded-md border border-border bg-surface-lowest p-5">
            <h2 className="font-heading text-base font-semibold">Conversation history</h2>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-sm border border-border bg-surface-low py-1.5 pr-3 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <ul className="divide-y divide-border">
              {filteredConversations.map((conv) => (
                <li key={conv.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(conv.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 py-2.5 text-left text-xs transition-colors hover:text-primary",
                      conv.id === activeConversation.id && "font-semibold text-coral"
                    )}
                  >
                    <span className="truncate">{conv.title}</span>
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                      {conv.updatedAt}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
