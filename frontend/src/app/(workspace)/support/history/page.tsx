import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { TicketListView } from "@/features/tickets/components/ticket-list-view";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function SupportHistoryPage() {
  const closedTickets = DEMO_TICKETS.filter(
    (ticket) => ticket.status === "Resolved" || ticket.status === "Closed"
  );

  return (
    <div className="space-y-6">
      <PageHeader
        badge="IT Support Portal"
        title="Resolution History"
        description="Review completed incidents, root causes, and resolution summaries."
      />
      <IllustrativeBanner />
      <TicketListView
        tickets={closedTickets}
        portalRole="support"
        basePath="/support"
        heading="Completed Tickets"
      />
    </div>
  );
}
