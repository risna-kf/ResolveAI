"use client";

import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { TicketPriorityBadge, TicketStatusBadge } from "@/components/shared/status-badges";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { SupportTicket, TicketPriority, TicketStatus, UserRole } from "@/types/domain";

interface TicketListViewProps {
  tickets: SupportTicket[];
  portalRole: UserRole;
  basePath: string;
  heading?: string;
  allowCreate?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

const STATUS_OPTIONS: Array<"All" | TicketStatus> = [
  "All",
  "Open",
  "Assigned",
  "In Progress",
  "Waiting for Employee",
  "Resolved",
  "Closed",
];

const PRIORITY_OPTIONS: Array<"All" | TicketPriority> = [
  "All",
  "Critical",
  "High",
  "Medium",
  "Low",
];

export function TicketListView({
  tickets,
  portalRole,
  basePath,
  heading = "Tickets",
  allowCreate = false,
  emptyTitle = "No support tickets yet",
  emptyDescription = "Adjust your filters or create a support ticket to get help.",
}: TicketListViewProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | TicketStatus>("All");
  const [priorityFilter, setPriorityFilter] = useState<"All" | TicketPriority>("All");

  const filteredTickets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tickets.filter((ticket) => {
      const matchesQuery =
        !query ||
        ticket.id.toLowerCase().includes(query) ||
        ticket.subject.toLowerCase().includes(query) ||
        ticket.category.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "All" || ticket.status === statusFilter;
      const matchesPriority = priorityFilter === "All" || ticket.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [tickets, search, statusFilter, priorityFilter]);

  const hasFilters = search.trim().length > 0 || statusFilter !== "All" || priorityFilter !== "All";

  return (
    <Card>
      <CardHeader className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>{heading}</CardTitle>
          {allowCreate ? (
            <Link
              href={`${basePath}/tickets/new`}
              className={buttonVariants({ variant: "default", size: "sm" })}
            >
              <Plus className="size-4" />
              <span>Create ticket</span>
            </Link>
          ) : null}
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ticket ID (e.g. RA-1042) or subject..."
              aria-label="Search tickets"
              className="pl-8"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "All" | TicketStatus)}
              className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  Status: {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by priority"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as "All" | TicketPriority)}
              className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {PRIORITY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  Priority: {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {filteredTickets.length === 0 ? (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            action={
              hasFilters ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("All");
                    setPriorityFilter("All");
                  }}
                >
                  Clear filters
                </Button>
              ) : allowCreate ? (
                <Link
                  href={`${basePath}/tickets/new`}
                  className={buttonVariants({ variant: "default", size: "sm" })}
                >
                  Create your first ticket
                </Link>
              ) : undefined
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-muted-foreground">
                  <th className="py-2.5 pr-4 font-medium">ID</th>
                  <th className="py-2.5 pr-4 font-medium">Subject</th>
                  <th className="py-2.5 pr-4 font-medium">Category</th>
                  <th className="py-2.5 pr-4 font-medium">Priority</th>
                  <th className="py-2.5 pr-4 font-medium">Status</th>
                  {portalRole !== "employee" ? (
                    <th className="py-2.5 pr-4 font-medium">Requester</th>
                  ) : null}
                  <th className="py-2.5 pr-4 font-medium">Updated</th>
                  <th className="py-2.5 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-muted/40">
                    <td className="py-3 pr-4 font-mono text-xs font-medium">{ticket.id}</td>
                    <td className="py-3 pr-4 font-medium">
                      <Link
                        href={`${basePath}/tickets/${ticket.id}`}
                        className="hover:text-primary hover:underline"
                      >
                        {ticket.subject}
                      </Link>
                    </td>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">{ticket.category}</td>
                    <td className="py-3 pr-4">
                      <TicketPriorityBadge priority={ticket.priority} />
                    </td>
                    <td className="py-3 pr-4">
                      <TicketStatusBadge status={ticket.status} />
                    </td>
                    {portalRole !== "employee" ? (
                      <td className="py-3 pr-4 text-xs text-muted-foreground">
                        {ticket.requesterName}
                      </td>
                    ) : null}
                    <td className="py-3 pr-4 text-xs text-muted-foreground">{ticket.updatedAt}</td>
                    <td className="py-3 text-right">
                      <Link
                        href={`${basePath}/tickets/${ticket.id}`}
                        className={buttonVariants({ variant: "outline", size: "xs" })}
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
