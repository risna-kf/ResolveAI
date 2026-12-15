import { PageHeader } from "@/components/shared/page-header";
import { TicketListView } from "@/features/tickets/components/ticket-list-view";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function AdminAllTicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="All Tickets"
        description="Organisation-wide oversight across every support queue and ticket stage."
      />
      <TicketListView
        tickets={DEMO_TICKETS}
        portalRole="admin"
        basePath="/admin"
        heading="Organisation Ticket Monitor"
      />
    </div>
  );
}
