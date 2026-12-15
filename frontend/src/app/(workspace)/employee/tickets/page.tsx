import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { TicketListView } from "@/features/tickets/components/ticket-list-view";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function EmployeeTicketsPage() {
  const employeeTickets = DEMO_TICKETS.filter((t) => t.requesterName === "Alex Rivera");

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Employee Portal"
        title="My Tickets"
        description="Search, filter, and track your submitted IT support requests."
      />
      <IllustrativeBanner />
      <TicketListView
        tickets={employeeTickets}
        portalRole="employee"
        basePath="/employee"
        heading="My Support Requests"
        allowCreate
      />
    </div>
  );
}
