import { AlertTriangle, CheckCircle2, Clock, Inbox, UserCheck } from "lucide-react";
import Link from "next/link";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { TicketPriorityBadge, TicketStatusBadge } from "@/components/shared/status-badges";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SupportCharts } from "@/features/analytics/components/support-charts";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function SupportDashboardPage() {
  const priorityQueue = DEMO_TICKETS.filter(
    (ticket) => ticket.status !== "Resolved" && ticket.status !== "Closed"
  );

  return (
    <div className="space-y-6">
      <PageHeader
        badge="IT Support Engineer Portal"
        title="Support Operations Dashboard"
        description="Operational triage metrics, active engineering workload, and priority incident queue."
        actions={
          <Link href="/support/tickets" className={buttonVariants({ variant: "default" })}>
            Open Ticket Queue
          </Link>
        }
      />

      <IllustrativeBanner message="Operational dashboard preview with illustrative queue metrics. Live FastAPI queue feeds integrate in Phase 05." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="New tickets" value={14} hint="Illustrative queue" icon={Inbox} />
        <StatCard label="Assigned" value={6} hint="To Priya Nair" icon={UserCheck} />
        <StatCard label="In progress" value={4} hint="Active investigation" icon={Clock} />
        <StatCard label="Resolved" value={38} hint="Last 7 days" icon={CheckCircle2} />
        <StatCard label="High priority" value={2} hint="Critical / High SLA" icon={AlertTriangle} />
      </div>

      <SupportCharts />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Priority Support Queue</CardTitle>
            <CardDescription>
              Incoming escalations ordered by urgency and AI triage context
            </CardDescription>
          </div>
          <Link
            href="/support/tickets"
            className={buttonVariants({ variant: "outline", size: "xs" })}
          >
            Full Queue
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-muted-foreground">
                  <th className="py-2.5 pr-4 font-medium">Ticket</th>
                  <th className="py-2.5 pr-4 font-medium">Subject</th>
                  <th className="py-2.5 pr-4 font-medium">Priority</th>
                  <th className="py-2.5 pr-4 font-medium">Status</th>
                  <th className="py-2.5 pr-4 font-medium">Team</th>
                  <th className="py-2.5 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {priorityQueue.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-muted/40">
                    <td className="py-3 pr-4 font-mono text-xs font-medium">{ticket.id}</td>
                    <td className="py-3 pr-4 font-medium">{ticket.subject}</td>
                    <td className="py-3 pr-4">
                      <TicketPriorityBadge priority={ticket.priority} />
                    </td>
                    <td className="py-3 pr-4">
                      <TicketStatusBadge status={ticket.status} />
                    </td>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">
                      {ticket.assignedTeam}
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/support/tickets/${ticket.id}`}
                        className={buttonVariants({ variant: "outline", size: "xs" })}
                      >
                        Investigate
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
