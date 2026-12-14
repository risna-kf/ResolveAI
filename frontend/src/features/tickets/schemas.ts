import { z } from "zod";

export const ticketPrioritySchema = z.enum(["low", "medium", "high", "urgent"]);
export const ticketCategorySchema = z.enum([
  "access",
  "hardware",
  "software",
  "network",
  "security",
  "other",
]);

export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Ticket title must be at least 5 characters")
    .max(140, "Ticket title must be 140 characters or fewer"),
  description: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing the issue")
    .max(4000, "Description must be 4000 characters or fewer"),
  category: ticketCategorySchema,
  priority: ticketPrioritySchema,
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;
