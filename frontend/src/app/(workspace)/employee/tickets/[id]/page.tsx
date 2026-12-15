import { notFound } from "next/navigation";
import { TicketDetailView } from "@/features/tickets/components/ticket-detail-view";
import { DEMO_TICKETS } from "@/mocks/resolveai-data";

export default async function EmployeeTicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = DEMO_TICKETS.find((item) => item.id.toLowerCase() === id.toLowerCase());
  if (!ticket) {
    notFound();
  }

  return <TicketDetailView initialTicket={ticket} portalRole="employee" basePath="/employee" />;
}
