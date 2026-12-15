import { PageHeader } from "@/components/shared/page-header";
import { CreateTicketForm } from "@/features/tickets/components/create-ticket-form";

export default function EmployeeNewTicketPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Employee Portal"
        title="New Support Request"
        description="Submit a manual ticket when self-service troubleshooting did not resolve your issue."
      />
      <CreateTicketForm />
    </div>
  );
}
