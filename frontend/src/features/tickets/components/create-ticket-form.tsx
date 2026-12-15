"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createTicketSchema, type CreateTicketInput } from "@/features/tickets/schemas";

export function CreateTicketForm() {
  const router = useRouter();
  const [attachmentName, setAttachmentName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CreateTicketInput>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "Software",
      priority: "Medium",
      businessImpact: "",
      preferredContact: "In-App Portal",
    },
  });

  const handleSuggestClassification = () => {
    const titleValue = getValues("title");
    const descriptionValue = getValues("description");
    const combined = `${titleValue} ${descriptionValue}`.toLowerCase();
    if (combined.includes("vpn") || combined.includes("network") || combined.includes("wifi")) {
      setValue("category", "Network");
      setValue("priority", "High");
      toast.info("AI suggested Network / High", {
        description: "You can adjust these fields before submitting.",
      });
      return;
    }
    if (combined.includes("password") || combined.includes("mfa") || combined.includes("sso")) {
      setValue("category", "Account & Access");
      setValue("priority", "High");
      toast.info("AI suggested Account & Access / High");
      return;
    }
    toast.info("AI classification preview", {
      description: "Kept Software / Medium based on current description.",
    });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    }
  };

  const onSubmit = (data: CreateTicketInput) => {
    toast.success("Support ticket created (demo preview)", {
      description: `"${data.title}" (${data.category} • ${data.priority}) validated and queued.`,
    });
    reset();
    setAttachmentName(null);
    router.push("/employee/tickets");
  };

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Create Support Ticket</CardTitle>
          <CardDescription>
            Provide issue details and optional error screenshots. Validated with React Hook Form +
            Zod.
          </CardDescription>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={handleSuggestClassification}>
          <Sparkles className="size-3.5 text-indigo-500" />
          <span>AI Suggest Category</span>
        </Button>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="ticket-title">Subject</Label>
            <Input
              id="ticket-title"
              placeholder="e.g., Unable to connect to corporate VPN (Error 809)"
              aria-invalid={Boolean(errors.title)}
              {...register("title")}
            />
            {errors.title ? (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="ticket-category">Issue Category</Label>
              <select
                id="ticket-category"
                className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                {...register("category")}
              >
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Network">Network</option>
                <option value="Account & Access">Account &amp; Access</option>
                <option value="Email">Email</option>
                <option value="Security">Security</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ticket-priority">Priority</Label>
              <select
                id="ticket-priority"
                className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                {...register("priority")}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ticket-contact">Preferred Contact</Label>
              <select
                id="ticket-contact"
                className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                {...register("preferredContact")}
              >
                <option value="In-App Portal">In-App Portal</option>
                <option value="Email">Email</option>
                <option value="Phone">Phone</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ticket-description">Description</Label>
            <Textarea
              id="ticket-description"
              rows={4}
              placeholder="Describe steps to reproduce, error codes, and what you already tried..."
              aria-invalid={Boolean(errors.description)}
              {...register("description")}
            />
            {errors.description ? (
              <p className="text-xs text-destructive">{errors.description.message}</p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="ticket-impact">Business Impact (optional)</Label>
              <Input
                id="ticket-impact"
                placeholder="e.g., Blocking access to deployment environment"
                {...register("businessImpact")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ticket-attachment">Screenshot Attachment (optional)</Label>
              <label
                htmlFor="ticket-attachment"
                className="flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-input px-3 text-xs text-muted-foreground hover:bg-muted/40"
              >
                <ImagePlus className="size-3.5" />
                <span className="truncate">
                  {attachmentName ?? "Upload PNG, JPG, or error screenshot"}
                </span>
              </label>
              <input
                id="ticket-attachment"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Link href="/employee/tickets" className={buttonVariants({ variant: "outline" })}>
              Cancel
            </Link>
            <Button type="submit">Create ticket</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
