import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { TicketListView } from "@/features/tickets/components/ticket-list-view";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default function SupportTicketsQueuePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="IT Support Portal"
        title="Ticket Queue"
        description="Search and triage permitted incoming support requests across queues."
      />
      <IllustrativeBanner />
      <TicketListView
        tickets={DEMO_TICKETS}
        portalRole="support"
        basePath="/support"
        heading="Permitted Support Queue"
      />
    </div>
  );
}
