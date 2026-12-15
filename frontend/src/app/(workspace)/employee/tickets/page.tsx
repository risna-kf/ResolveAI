import { Bot } from "lucide-react";
import Link from "next/link";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { CreateTicketForm } from "@/features/tickets/components/create-ticket-form";
import { TicketListView } from "@/features/tickets/components/ticket-list-view";
import { buttonVariants } from "@/components/ui/button";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function EmployeeTicketsPage() {
  const employeeTickets = DEMO_TICKETS.filter((t) => t.requesterName === "Alex Rivera");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-[28px] leading-[34px] font-semibold tracking-tight">
            My Tickets
          </h1>
          <p className="text-sm text-muted-foreground">
            Search, track, and create IT support requests with AI-suggested categorization.
          </p>
        </div>
        <Link
          href="/employee/assistant"
          className={buttonVariants({ variant: "outline", className: "rounded-sm" })}
        >
          <Bot className="size-4" />
          <span>Ask AI first</span>
        </Link>
      </div>

      <IllustrativeBanner />

      {/* Split Layout matching Stitch zip5: 7-col Table / 5-col Create Ticket Form */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TicketListView
            tickets={employeeTickets}
            portalRole="employee"
            basePath="/employee"
            heading="Support Requests"
          />
        </div>
        <div className="lg:col-span-5">
          <CreateTicketForm />
        </div>
      </div>
    </div>
  );
}
