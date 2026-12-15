"use client";

import { AlertTriangle, CheckCircle2, Clock, Inbox, Sparkles, UserCheck, Zap } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { StatCard } from "@/components/shared/stat-card";
import { TicketPriorityBadge, TicketStatusBadge } from "@/components/shared/status-badges";
import { buttonVariants } from "@/components/ui/button";
import { SupportCharts } from "@/features/analytics/components/support-charts";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";
import type { SupportTicket } from "@/types/domain";

type QueueTab = "all" | "high" | "unassigned";

export function SupportOperationsView() {
  const [tickets, setTickets] = useState<SupportTicket[]>(DEMO_TICKETS);
  const [activeTab, setActiveTab] = useState<QueueTab>("all");
  const [selectedTicketId, setSelectedTicketId] = useState<string>(DEMO_TICKETS[0].id);
  const [draftReplies, setDraftReplies] = useState<Record<string, string>>({});
  const [resolveOpen, setResolveOpen] = useState(false);

  const visibleQueue = useMemo(() => {
    return tickets.filter((ticket) => {
      if (activeTab === "high") {
        return ticket.priority === "Critical" || ticket.priority === "High";
      }
      if (activeTab === "unassigned") {
        return !ticket.assignedEngineer;
      }
      return true;
    });
  }, [tickets, activeTab]);

  const selectedTicket =
    visibleQueue.find((t) => t.id === selectedTicketId) ?? visibleQueue[0] ?? tickets[0];

  const currentReply =
    draftReplies[selectedTicket.id] ??
    `Hi ${selectedTicket.requesterName}, I reviewed your ${selectedTicket.category.toLowerCase()} diagnostics (${selectedTicket.aiSummary}). Let's apply the verified resolution steps now.`;

  const handleResolveConfirm = () => {
    setTickets((prev) =>
      prev.map((item) =>
        item.id === selectedTicket.id
          ? {
              ...item,
              status: "Resolved",
              updatedAt: "Just now",
              resolutionSummary: currentReply,
            }
          : item
      )
    );
    toast.success(`Ticket ${selectedTicket.id} resolved`, {
      description: "Response sent to employee and recorded in resolution history.",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header matching Stitch zip2 */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-[28px] leading-[34px] font-semibold tracking-tight">
            Support Operations Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Prioritized escalations with AI-drafted diagnostics and RAG citations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/support/tickets"
            className={buttonVariants({ variant: "outline", className: "rounded-sm" })}
          >
            Full Ticket Queue
          </Link>
          <button
            type="button"
            onClick={() => {
              setActiveTab("high");
              toast.info("Filtered to Critical & High priority SLA queue");
            }}
            className="inline-flex items-center gap-1.5 rounded-sm bg-coral px-3.5 py-2 text-[13px] font-semibold text-coral-foreground transition-opacity hover:opacity-90"
          >
            <Zap className="size-4" />
            <span>Prioritise High SLA</span>
          </button>
        </div>
      </div>

      <IllustrativeBanner message="Operational queue preview with illustrative metrics and AI-drafted engineer responses." />

      {/* 4-Metric Strip with Sparklines matching Stitch zip2 */}
      <section
        aria-label="Support queue metrics"
        className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4"
      >
        <StatCard
          label="Open queue"
          value={tickets.filter((t) => t.status === "Open").length}
          hint="Permitted queue"
          icon={Inbox}
          accent="info"
          sparklinePath="M2 16L12 12L22 15L32 9L46 11"
        />
        <StatCard
          label="Assigned"
          value={tickets.filter((t) => Boolean(t.assignedEngineer)).length}
          hint="Active engineers"
          icon={UserCheck}
          accent="coral"
          sparklinePath="M2 14L12 16L22 10L32 12L46 7"
        />
        <StatCard
          label="In progress"
          value={tickets.filter((t) => t.status === "In Progress").length}
          hint="Under investigation"
          icon={Clock}
          accent="success"
          sparklinePath="M2 6L12 9L22 13L32 15L46 19"
        />
        <StatCard
          label="High / Critical"
          value={tickets.filter((t) => t.priority === "Critical" || t.priority === "High").length}
          hint="Priority SLA"
          icon={AlertTriangle}
          accent="warning"
          sparklinePath="M2 18L12 14L22 12L32 8L46 5"
        />
      </section>

      {/* Queue Table (7 cols) + AI Co-Pilot Inspector (5 cols) matching Stitch zip2 */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="flex flex-col gap-3 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-base font-semibold">Escalated tickets</h2>
            <div className="flex items-center gap-1 rounded-sm border border-border bg-surface-low p-1">
              {[
                { key: "all", label: `All (${tickets.length})` },
                {
                  key: "high",
                  label: `High SLA (${tickets.filter((t) => t.priority === "Critical" || t.priority === "High").length})`,
                },
                {
                  key: "unassigned",
                  label: `Unassigned (${tickets.filter((t) => !t.assignedEngineer).length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key as QueueTab)}
                  className={cn(
                    "rounded-sm px-2.5 py-1 text-[11px] font-semibold transition-colors",
                    activeTab === tab.key
                      ? "border border-border bg-surface-lowest text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full overflow-x-auto rounded-md border border-border bg-surface-lowest">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface-low text-xs font-medium text-muted-foreground">
                  <th className="px-4 py-2.5">Ticket</th>
                  <th className="px-4 py-2.5">Issue &amp; Reporter</th>
                  <th className="px-4 py-2.5">Priority</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {visibleQueue.map((ticket) => {
                  const selected = ticket.id === selectedTicket.id;
                  return (
                    <tr
                      key={ticket.id}
                      onClick={() => setSelectedTicketId(ticket.id)}
                      className={cn(
                        "cursor-pointer transition-colors hover:bg-surface-low",
                        selected && "bg-surface-low"
                      )}
                    >
                      <td className="px-4 py-3 font-mono text-[13px] whitespace-nowrap tabular-nums">
                        <span className={cn(selected && "font-semibold text-coral")}>
                          {ticket.id}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium">{ticket.subject}</p>
                        <p className="text-xs text-muted-foreground">
                          {ticket.requesterName} • {ticket.assignedTeam}
                        </p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <TicketPriorityBadge priority={ticket.priority} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <TicketStatusBadge status={ticket.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right 5 Cols: Selected Ticket AI Co-Pilot Inspector */}
        <aside className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-5 lg:col-span-5">
          <header className="flex items-center justify-between gap-2 border-b border-border pb-3">
            <div>
              <span className="font-mono text-[11px] uppercase text-coral">
                Inspecting {selectedTicket.id}
              </span>
              <h2 className="font-heading text-base font-semibold">{selectedTicket.subject}</h2>
            </div>
            <TicketStatusBadge status={selectedTicket.status} />
          </header>

          <div className="flex flex-col gap-1.5 rounded-sm border border-border bg-surface-low p-3.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-coral">
                <Sparkles className="size-3" />
                <span>AI Triage Summary</span>
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {selectedTicket.category}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {selectedTicket.aiSummary}
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="copilot-draft" className="text-xs font-medium">
              AI-drafted engineer response (editable)
            </label>
            <textarea
              id="copilot-draft"
              rows={4}
              value={currentReply}
              onChange={(e) =>
                setDraftReplies((prev) => ({
                  ...prev,
                  [selectedTicket.id]: e.target.value,
                }))
              }
              className="w-full resize-none rounded-sm border border-border bg-surface-low px-3.5 py-2 text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
            <Link
              href={`/support/tickets/${selectedTicket.id}`}
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "rounded-sm",
              })}
            >
              Full Investigation
            </Link>
            <button
              type="button"
              onClick={() => setResolveOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3.5 py-2 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <CheckCircle2 className="size-4" />
              <span>Send &amp; Resolve</span>
            </button>
          </footer>
        </aside>
      </div>

      {/* Workload & Category Charts (Master Guide Section 06.1) */}
      <SupportCharts />

      <ConfirmDialog
        open={resolveOpen}
        onOpenChange={setResolveOpen}
        title={`Resolve ${selectedTicket.id}?`}
        description="This sends your drafted response to the employee and transitions the ticket to Resolved."
        confirmLabel="Confirm & Resolve"
        onConfirm={handleResolveConfirm}
      />
    </div>
  );
}
