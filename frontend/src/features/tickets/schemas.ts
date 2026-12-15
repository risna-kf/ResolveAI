import { z } from "zod";

export const ticketPrioritySchema = z.enum(["Low", "Medium", "High", "Critical"]);

export const ticketCategorySchema = z.enum([
  "Hardware",
  "Software",
  "Network",
  "Account & Access",
  "Email",
  "Security",
  "Other",
]);

export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Ticket subject must be at least 5 characters")
    .max(140, "Ticket subject must be 140 characters or fewer"),
  description: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing the issue")
    .max(4000, "Description must be 4000 characters or fewer"),
  category: ticketCategorySchema,
  priority: ticketPrioritySchema,
  businessImpact: z
    .string()
    .trim()
    .max(300, "Business impact must be 300 characters or fewer")
    .optional(),
  preferredContact: z.enum(["Email", "In-App Portal", "Phone"]).optional(),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
