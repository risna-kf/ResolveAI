import { Bot } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { TicketListView } from "@/features/tickets/components/ticket-list-view";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function EmployeeTicketsPage() {
  const employeeTickets = DEMO_TICKETS.filter((t) => t.requesterName === "Alex Rivera");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">My Tickets</h1>
          <p className="text-sm text-muted-foreground">
            Track the status of your IT requests or submit a new support ticket.
          </p>
        </div>
        <Link href="/employee/assistant" className={buttonVariants({ variant: "outline" })}>
          <Bot className="size-4" />
          <span>Try AI Assistant first</span>
        </Link>
      </div>

      <TicketListView
        tickets={employeeTickets}
        portalRole="employee"
        basePath="/employee"
        heading="Your Support Requests"
        allowCreate
      />
    </div>
  );
}
