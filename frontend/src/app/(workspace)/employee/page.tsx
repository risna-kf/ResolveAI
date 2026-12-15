"use client";

import { ArrowRight, BookOpen, Bot, Plus, Search, Ticket } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { TicketStatusBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import { DEMO_KNOWLEDGE_ARTICLES, DEMO_TICKETS } from "@/mocks/resolveai-data";

const COMMON_ISSUES = [
  { label: "VPN won't connect", prompt: "My company VPN is not connecting. It shows error 809." },
  { label: "Reset MFA / new phone", prompt: "I got a new phone and MFA prompts are not arriving." },
  { label: "Printer offline", prompt: "My printer shows offline on the 2nd floor." },
];

export default function EmployeeDashboardPage() {
  const router = useRouter();
  const [question, setQuestion] = useState("");

  const myTickets = DEMO_TICKETS.filter((t) => t.requesterName === "Alex Rivera").slice(0, 3);
  const topGuides = DEMO_KNOWLEDGE_ARTICLES.filter((a) => a.indexingStatus === "Indexed").slice(
    0,
    3
  );

  const handleAskSubmit = (event: FormEvent) => {
    event.preventDefault();
    const q = question.trim();
    if (!q) {
      router.push("/employee/assistant");
      return;
    }
    router.push(`/employee/assistant?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      {/* Friendly Welcome & Single Focused Ask Box */}
      <section className="rounded-2xl border border-border bg-surface-lowest p-6 shadow-xs sm:p-8">
        <div className="space-y-1.5">
          <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Good morning, Alex
          </h1>
          <p className="text-sm text-muted-foreground">
            What can we help you fix today? Ask ResolveAI for instant steps or submit a ticket.
          </p>
        </div>

        <form onSubmit={handleAskSubmit} className="mt-5 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Describe your IT problem (e.g., VPN Error 809, printer offline)..."
              aria-label="Ask ResolveAI"
              className="h-11 w-full rounded-lg border border-input bg-surface-low pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <Button type="submit" size="lg" className="h-11 px-5">
            <Bot className="size-4" />
            <span>Ask ResolveAI</span>
          </Button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-muted-foreground">Common issues:</span>
          {COMMON_ISSUES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                router.push(`/employee/assistant?q=${encodeURIComponent(item.prompt)}`)
              }
              className="rounded-full border border-border bg-surface-low px-3 py-1 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3 Simple Action Cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/employee/assistant"
          className="flex items-start gap-3 rounded-xl border border-border bg-surface-lowest p-4 transition-colors hover:border-primary"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Bot className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">AI Assistant</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Chat or upload an error screenshot
            </p>
          </div>
        </Link>

        <Link
          href="/employee/tickets/new"
          className="flex items-start gap-3 rounded-xl border border-border bg-surface-lowest p-4 transition-colors hover:border-primary"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Plus className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">Submit a Ticket</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Request help from IT Support</p>
          </div>
        </Link>

        <Link
          href="/employee/knowledge"
          className="flex items-start gap-3 rounded-xl border border-border bg-surface-lowest p-4 transition-colors hover:border-primary"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BookOpen className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">Help Guides</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Browse step-by-step IT manuals</p>
          </div>
        </Link>
      </section>

      {/* Simple Recent Tickets & Popular Guides */}
      <div className="grid gap-6 md:grid-cols-12">
        <section className="rounded-xl border border-border bg-surface-lowest p-5 md:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ticket className="size-4 text-muted-foreground" />
              <h2 className="font-heading text-base font-semibold">Your Recent Tickets</h2>
            </div>
            <Link
              href="/employee/tickets"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <span>View all</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {myTickets.map((ticket) => (
              <Link
                key={ticket.id}
                href={`/employee/tickets/${ticket.id}`}
                className="flex items-center justify-between gap-3 py-3 transition-colors hover:opacity-80"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{ticket.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    {ticket.id} • Updated {ticket.updatedAt}
                  </p>
                </div>
                <TicketStatusBadge status={ticket.status} />
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-surface-lowest p-5 md:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold">Popular Guides</h2>
            <Link
              href="/employee/knowledge"
              className="text-xs font-medium text-primary hover:underline"
            >
              All guides
            </Link>
          </div>

          <div className="space-y-2.5">
            {topGuides.map((guide) => (
              <Link
                key={guide.id}
                href={`/employee/knowledge/${guide.id}`}
                className="block rounded-lg border border-border bg-surface-low/60 p-3 transition-colors hover:border-primary"
              >
                <p className="text-xs font-semibold">{guide.title}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{guide.category}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
