import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { TicketListView } from "@/features/tickets/components/ticket-list-view";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function SupportAssignedPage() {
  const assignedTickets = DEMO_TICKETS.filter((ticket) => Boolean(ticket.assignedEngineer));

  return (
    <div className="space-y-6">
      <PageHeader
        badge="IT Support Portal"
        title="Assigned Tickets"
        description="Incidents assigned to support engineers for active investigation."
      />
      <IllustrativeBanner />
      <TicketListView
        tickets={assignedTickets}
        portalRole="support"
        basePath="/support"
        heading="Assigned Incidents"
      />
    </div>
  );
}
