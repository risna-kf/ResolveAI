import {
  ArrowRight,
  Bell,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock,
  FolderOpen,
  Plus,
  Search,
  Ticket,
} from "lucide-react";
import Link from "next/link";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { TicketStatusBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_KNOWLEDGE_ARTICLES, DEMO_NOTIFICATIONS, DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function EmployeeDashboardPage() {
  const employeeTickets = DEMO_TICKETS.filter((t) => t.requesterName === "Alex Rivera");
  const popularArticles = DEMO_KNOWLEDGE_ARTICLES.filter(
    (a) => a.indexingStatus === "Indexed"
  ).slice(0, 3);
  const notifications = DEMO_NOTIFICATIONS.filter((n) => n.portal === "employee");

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Employee Portal"
        title="Good morning, Alex — How can we help you today?"
        description="Troubleshoot technical issues with ResolveAI, track support tickets, or search approved IT guides."
        actions={
          <>
            <Link href="/employee/assistant" className={buttonVariants({ variant: "default" })}>
              <Bot className="size-4" />
              <span>Ask AI</span>
            </Link>
            <Link href="/employee/tickets/new" className={buttonVariants({ variant: "outline" })}>
              <Plus className="size-4" />
              <span>Create Ticket</span>
            </Link>
            <Link href="/employee/knowledge" className={buttonVariants({ variant: "outline" })}>
              <Search className="size-4" />
              <span>Find Solution</span>
            </Link>
          </>
        }
      />

      <IllustrativeBanner message="Employee dashboard concept using demonstration data. Live ticket counts and notifications connect in Phase 05." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="My tickets" value={12} hint="Illustrative data" icon={Ticket} />
        <StatCard label="Open" value={3} hint="Illustrative data" icon={FolderOpen} />
        <StatCard label="In progress" value={2} hint="Illustrative data" icon={Clock} />
        <StatCard label="Resolved" value={7} hint="Illustrative data" icon={CheckCircle2} />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Tickets & Activity */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Tickets</CardTitle>
              <CardDescription>Latest status updates on your IT requests</CardDescription>
            </div>
            <Link
              href="/employee/tickets"
              className={buttonVariants({ variant: "outline", size: "xs" })}
            >
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Recent ticket</th>
                    <th className="py-2 pr-4 font-medium">Subject</th>
                    <th className="py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {employeeTickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-muted/40">
                      <td className="py-3 pr-4 font-mono text-xs font-medium">
                        <Link
                          href={`/employee/tickets/${ticket.id}`}
                          className="text-primary hover:underline"
                        >
                          {ticket.id}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 font-medium">{ticket.subject}</td>
                      <td className="py-3">
                        <TicketStatusBadge status={ticket.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* AI Assistant Shortcut & Notifications */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="border-indigo-500/25 bg-indigo-500/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bot className="size-4 text-indigo-500" />
                  <span>Start AI Troubleshooting</span>
                </CardTitle>
                <Badge variant="secondary">RAG + Multimodal</Badge>
              </div>
              <CardDescription>
                Upload an error screenshot or describe your symptom to get cited internal IT steps
                before opening a ticket.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/employee/assistant"
                className={buttonVariants({
                  variant: "default",
                  className: "w-full justify-between",
                })}
              >
                <span>Open AI Assistant</span>
                <ArrowRight className="size-4" />
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Bell className="size-4 text-muted-foreground" />
                <span>Recent Notifications</span>
              </CardTitle>
              <Link href="/employee/notifications" className="text-xs text-primary hover:underline">
                All alerts
              </Link>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {notifications.map((notif) => (
                <Link
                  key={notif.id}
                  href={notif.href}
                  className="block rounded-lg border p-3 text-xs transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">{notif.title}</span>
                    <span className="text-[11px] text-muted-foreground">{notif.timestamp}</span>
                  </div>
                  <p className="mt-1 text-muted-foreground">{notif.description}</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Popular Knowledge Articles */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="size-4 text-indigo-500" />
              <span>Popular Knowledge Articles</span>
            </CardTitle>
            <CardDescription>Frequently used authorised IT support guides</CardDescription>
          </div>
          <Link
            href="/employee/knowledge"
            className={buttonVariants({ variant: "outline", size: "xs" })}
          >
            Browse Knowledge Base
          </Link>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {popularArticles.map((article) => (
            <Link
              key={article.id}
              href={`/employee/knowledge/${article.id}`}
              className="rounded-xl border p-4 transition-colors hover:bg-muted/40"
            >
              <Badge variant="outline">{article.category}</Badge>
              <p className="mt-2 text-sm font-semibold">{article.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{article.summary}</p>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
