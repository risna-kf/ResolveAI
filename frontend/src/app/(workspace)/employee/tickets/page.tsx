"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createTicketSchema, type CreateTicketInput } from "@/features/tickets/schemas";

export default function EmployeeTicketsPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTicketInput>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "software",
      priority: "medium",
    },
  });

  const onSubmit = (data: CreateTicketInput) => {
    toast.success("Ticket payload validated", {
      description: `"${data.title}" (${data.priority}) will be sent to FastAPI in Phase 05.`,
    });
    reset();
  };

  return (
    <div className="space-y-6">
      <FeaturePlaceholder
        portalLabel="Employee Portal"
        title="My Tickets"
        description="Submit new IT support requests and monitor progress across open incidents."
        metrics={[
          { label: "Open tickets", value: "24", hint: "Illustrative data" },
          { label: "Resolved tickets", value: "108", hint: "Illustrative data" },
        ]}
      />

      <Card>
        <CardHeader>
          <CardTitle>Create Ticket (Validation Preview)</CardTitle>
          <CardDescription>
            Validated client-side with React Hook Form and Zod before backend integration.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="ticket-title">Subject</Label>
              <Input
                id="ticket-title"
                placeholder="e.g., Unable to authenticate with corporate VPN"
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              {errors.title ? (
                <p className="text-xs text-destructive">{errors.title.message}</p>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ticket-category">Category</Label>
                <select
                  id="ticket-category"
                  className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  {...register("category")}
                >
                  <option value="access">Access &amp; Identity</option>
                  <option value="hardware">Hardware</option>
                  <option value="software">Software</option>
                  <option value="network">Network &amp; VPN</option>
                  <option value="security">Security</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ticket-priority">Priority</Label>
                <select
                  id="ticket-priority"
                  className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  {...register("priority")}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ticket-description">Description</Label>
              <Textarea
                id="ticket-description"
                rows={4}
                placeholder="Describe steps to reproduce, error codes, and impact..."
                aria-invalid={Boolean(errors.description)}
                {...register("description")}
              />
              {errors.description ? (
                <p className="text-xs text-destructive">{errors.description.message}</p>
              ) : null}
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => reset()}>
                Cancel
              </Button>
              <Button type="submit">Create ticket</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
