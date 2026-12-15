"use client";

import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  FileText,
  FolderOpen,
  ImagePlus,
  Layers,
  Plus,
  Search,
  Sparkles,
  Ticket,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { StatCard } from "@/components/shared/stat-card";
import { DocumentStatusBadge, TicketStatusBadge } from "@/components/shared/status-badges";
import { buttonVariants } from "@/components/ui/button";
import { DEMO_KNOWLEDGE_ARTICLES, DEMO_TICKETS } from "@/mocks/resolveai-data";

const QUICK_PROMPTS = [
  { label: "VPN Error 809", prompt: "Cannot connect to VPN (Error 809)" },
  { label: "Email sync issue", prompt: "Outlook calendar not syncing after password reset" },
  { label: "Printer offline", prompt: "Office printer not detected on 2nd floor" },
];

export default function EmployeeDashboardPage() {
  const [quickPrompt, setQuickPrompt] = useState("");
  const [kbQuery, setKbQuery] = useState("");

  const employeeTickets = DEMO_TICKETS.filter((t) => t.requesterName === "Alex Rivera").slice(0, 4);
  const indexedDocs = DEMO_KNOWLEDGE_ARTICLES.filter((d) =>
    kbQuery.trim()
      ? d.sourceFile.toLowerCase().includes(kbQuery.trim().toLowerCase()) ||
        d.title.toLowerCase().includes(kbQuery.trim().toLowerCase())
      : true
  ).slice(0, 3);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Page Title & Action Row matching Stitch zip0 */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-[28px] leading-[34px] font-semibold tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Good morning, Alex — How can we help you today?
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/employee/tickets/new"
            className={buttonVariants({ variant: "outline", className: "rounded-sm" })}
          >
            <Ticket className="size-4" />
            <span>Create ticket</span>
          </Link>
          <Link
            href="/employee/assistant"
            className="inline-flex items-center gap-1.5 rounded-sm bg-coral px-3.5 py-2 text-[13px] font-semibold text-coral-foreground transition-opacity hover:opacity-90"
          >
            <Plus className="size-4" />
            <span>New conversation</span>
          </Link>
        </div>
      </div>

      <IllustrativeBanner message="Employee dashboard concept using illustrative data. Live ticket counts, citations, and activity connect in Phases 05–07." />

      {/* Split Workspace: 7-col Left / 5-col Right matching Stitch zip0 */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column (7 cols) */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* 4-Metric Strip with Sparklines (Master Guide Section 05.1 values) */}
          <section
            aria-label="Support metrics"
            className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-4"
          >
            <StatCard
              label="My tickets"
              value={12}
              hint="Illustrative"
              icon={Layers}
              sparklinePath="M2 18L10 15L18 17L26 10L34 12L46 4"
            />
            <StatCard
              label="Open"
              value={3}
              hint="Illustrative"
              icon={FolderOpen}
              accent="warning"
              sparklinePath="M2 10L10 14L18 9L26 15L34 11L46 13"
            />
            <StatCard
              label="In progress"
              value={2}
              hint="Illustrative"
              icon={Clock}
              accent="info"
              sparklinePath="M2 14L10 12L18 15L26 11L34 13L46 9"
            />
            <StatCard
              label="Resolved"
              value={7}
              hint="Illustrative"
              icon={CheckCircle2}
              accent="success"
              sparklinePath="M2 20L10 17L18 14L26 12L34 7L46 3"
            />
          </section>

          {/* Support Activity Precision SVG Chart matching Stitch zip0 */}
          <section className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6">
            <header className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-base font-semibold">
                  Support activity (Illustrative)
                </h2>
                <p className="text-xs text-muted-foreground">
                  Weekly AI-resolved vs. escalated tickets with resolution trend
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-semibold text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-primary" aria-hidden="true" />
                  <span>AI resolved</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-xs bg-coral" aria-hidden="true" />
                  <span>Escalated</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-3 bg-emerald-400" aria-hidden="true" />
                  <span>AI rate</span>
                </span>
              </div>
            </header>

            <div className="rounded-sm border border-border bg-surface-low p-4">
              <svg
                className="h-44 w-full"
                viewBox="0 0 640 176"
                fill="none"
                role="img"
                aria-label="Illustrative weekly support activity chart"
              >
                <line x1="36" y1="20" x2="624" y2="20" stroke="#2A374A" strokeDasharray="3 3" />
                <line x1="36" y1="60" x2="624" y2="60" stroke="#2A374A" strokeDasharray="3 3" />
                <line x1="36" y1="100" x2="624" y2="100" stroke="#2A374A" strokeDasharray="3 3" />
                <line x1="36" y1="140" x2="624" y2="140" stroke="#2A374A" />

                <text x="26" y="24" textAnchor="end" fill="#9FACBF" fontSize="10">
                  30
                </text>
                <text x="26" y="64" textAnchor="end" fill="#9FACBF" fontSize="10">
                  20
                </text>
                <text x="26" y="104" textAnchor="end" fill="#9FACBF" fontSize="10">
                  10
                </text>
                <text x="26" y="144" textAnchor="end" fill="#9FACBF" fontSize="10">
                  0
                </text>

                <rect x="68" y="84" width="28" height="56" rx="2" fill="#B9C7E0" />
                <rect x="68" y="68" width="28" height="12" rx="2" fill="#FF8A5B" />
                <text x="82" y="160" textAnchor="middle" fill="#9FACBF" fontSize="11">
                  Mon
                </text>

                <rect x="150" y="64" width="28" height="76" rx="2" fill="#B9C7E0" />
                <rect x="150" y="40" width="28" height="20" rx="2" fill="#FF8A5B" />
                <text x="164" y="160" textAnchor="middle" fill="#9FACBF" fontSize="11">
                  Tue
                </text>

                <rect x="232" y="76" width="28" height="64" rx="2" fill="#B9C7E0" />
                <rect x="232" y="64" width="28" height="8" rx="2" fill="#FF8A5B" />
                <text x="246" y="160" textAnchor="middle" fill="#9FACBF" fontSize="11">
                  Wed
                </text>

                <rect x="314" y="52" width="28" height="88" rx="2" fill="#B9C7E0" />
                <rect x="314" y="32" width="28" height="16" rx="2" fill="#FF8A5B" />
                <text x="328" y="160" textAnchor="middle" fill="#9FACBF" fontSize="11">
                  Thu
                </text>

                <rect x="396" y="72" width="28" height="68" rx="2" fill="#B9C7E0" />
                <rect x="396" y="56" width="28" height="12" rx="2" fill="#FF8A5B" />
                <text x="410" y="160" textAnchor="middle" fill="#9FACBF" fontSize="11">
                  Fri
                </text>

                <rect x="478" y="116" width="28" height="24" rx="2" fill="#B9C7E0" />
                <rect x="478" y="108" width="28" height="4" rx="2" fill="#FF8A5B" />
                <text x="492" y="160" textAnchor="middle" fill="#9FACBF" fontSize="11">
                  Sat
                </text>

                <rect x="560" y="108" width="28" height="32" rx="2" fill="#B9C7E0" />
                <rect x="560" y="100" width="28" height="4" rx="2" fill="#FF8A5B" />
                <text x="574" y="160" textAnchor="middle" fill="#9FACBF" fontSize="11">
                  Sun
                </text>

                <path
                  d="M82 60 C123 48, 123 36, 164 34 C205 32, 205 56, 246 54 C287 52, 287 26, 328 24 C369 22, 369 48, 410 46 C451 44, 451 96, 492 98 C533 100, 533 90, 574 88"
                  stroke="#34D399"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="82" cy="60" r="3.5" fill="#34D399" stroke="#111827" strokeWidth="1.5" />
                <circle
                  cx="164"
                  cy="34"
                  r="3.5"
                  fill="#34D399"
                  stroke="#111827"
                  strokeWidth="1.5"
                />
                <circle
                  cx="246"
                  cy="54"
                  r="3.5"
                  fill="#34D399"
                  stroke="#111827"
                  strokeWidth="1.5"
                />
                <circle
                  cx="328"
                  cy="24"
                  r="3.5"
                  fill="#34D399"
                  stroke="#111827"
                  strokeWidth="1.5"
                />
                <circle
                  cx="410"
                  cy="46"
                  r="3.5"
                  fill="#34D399"
                  stroke="#111827"
                  strokeWidth="1.5"
                />
                <circle
                  cx="492"
                  cy="98"
                  r="3.5"
                  fill="#34D399"
                  stroke="#111827"
                  strokeWidth="1.5"
                />
                <circle
                  cx="574"
                  cy="88"
                  r="3.5"
                  fill="#34D399"
                  stroke="#111827"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            {/* Category Breakdown Strip */}
            <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
              {[
                { name: "Network", pct: "38%", widthClass: "w-[38%]", barClass: "bg-primary" },
                { name: "Software", pct: "29%", widthClass: "w-[29%]", barClass: "bg-primary" },
                { name: "Accounts", pct: "21%", widthClass: "w-[21%]", barClass: "bg-coral" },
                {
                  name: "Hardware",
                  pct: "12%",
                  widthClass: "w-[12%]",
                  barClass: "bg-muted-foreground",
                },
              ].map((cat) => (
                <div key={cat.name} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{cat.name}</span>
                    <span className="font-mono text-[11px] tabular-nums">{cat.pct}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-surface-container">
                    <div className={`h-1.5 rounded-full ${cat.barClass} ${cat.widthClass}`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Tickets Table (Master Guide Section 05.1 items) */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-semibold">Recent tickets</h2>
              <Link
                href="/employee/tickets"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <span>View all tickets</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="w-full overflow-x-auto rounded-md border border-border bg-surface-lowest">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-border bg-surface-low text-xs font-medium text-muted-foreground">
                    <th className="px-4 py-2.5">Ticket</th>
                    <th className="px-4 py-2.5">Issue</th>
                    <th className="px-4 py-2.5">Team</th>
                    <th className="px-4 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {employeeTickets.map((ticket) => (
                    <tr key={ticket.id} className="transition-colors hover:bg-surface-low">
                      <td className="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap tabular-nums">
                        <Link
                          href={`/employee/tickets/${ticket.id}`}
                          className="text-primary hover:underline"
                        >
                          {ticket.id}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5 font-medium">{ticket.subject}</td>
                      <td className="px-4 py-2.5 text-xs text-muted-foreground">
                        {ticket.assignedTeam}
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <TicketStatusBadge status={ticket.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column (5 cols): AI Assistant Launchpad + Knowledge Base Status */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* AI Support Assistant Launchpad Card */}
          <article className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6">
            <header className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-sm bg-coral-container text-coral-container-foreground">
                  <Bot className="size-4" />
                </span>
                <h2 className="font-heading text-base font-semibold">AI Support Assistant</h2>
              </div>
              <p className="text-xs text-muted-foreground">
                Describe your issue or attach an error screenshot for grounded troubleshooting.
              </p>
            </header>

            <div className="flex flex-col gap-2">
              <textarea
                rows={3}
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                placeholder="e.g., My company VPN is not connecting. It shows error 809..."
                aria-label="Describe your technical problem"
                className="w-full resize-none rounded-sm border border-border bg-surface-low px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-1.5">
                {QUICK_PROMPTS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => setQuickPrompt(chip.prompt)}
                    className="rounded-sm border border-border bg-surface-low px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1 rounded-sm border border-border bg-surface-low p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-coral">
                  <Sparkles className="size-3" />
                  <span>Latest AI Citation</span>
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">RAG Grounded</span>
              </div>
              <p className="text-xs">
                Verify internet connection, restart VPN client, and confirm approved server settings
                before escalating.
              </p>
              <p className="font-mono text-[11px] text-muted-foreground">
                Source: VPN Troubleshooting Guide.pdf • Page 4
              </p>
            </div>

            <footer className="flex items-center justify-between gap-2 border-t border-border pt-3">
              <Link
                href="/employee/assistant"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "rounded-sm",
                })}
              >
                <ImagePlus className="size-4" />
                <span>Upload screenshot</span>
              </Link>
              <Link
                href="/employee/assistant"
                className={buttonVariants({
                  variant: "default",
                  size: "sm",
                  className: "rounded-sm",
                })}
              >
                <span>Ask AI Assistant</span>
                <ArrowRight className="size-4" />
              </Link>
            </footer>
          </article>

          {/* Knowledge Base Status Card */}
          <section className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6">
            <header className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-base font-semibold">Knowledge Base</h2>
                <p className="text-xs text-muted-foreground">Authorised RAG document index</p>
              </div>
              <Link
                href="/employee/knowledge"
                className="font-mono text-[11px] text-primary hover:underline"
              >
                Browse all
              </Link>
            </header>

            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={kbQuery}
                onChange={(e) => setKbQuery(e.target.value)}
                placeholder="Search manuals, VPN guides, FAQs..."
                aria-label="Search knowledge base"
                className="w-full rounded-sm border border-border bg-surface-low py-2 pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <ul className="divide-y divide-border border-t border-border">
              {indexedDocs.map((doc) => (
                <li key={doc.id} className="flex items-center justify-between gap-2 py-2.5">
                  <Link
                    href={`/employee/knowledge/${doc.id}`}
                    className="flex min-w-0 items-center gap-2.5 hover:text-primary"
                  >
                    <FileText className="size-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{doc.sourceFile}</p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        {doc.category} • {doc.details}
                      </p>
                    </div>
                  </Link>
                  <DocumentStatusBadge status={doc.indexingStatus} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
