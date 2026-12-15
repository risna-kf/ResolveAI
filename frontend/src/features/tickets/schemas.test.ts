import { describe, expect, it } from "vitest";
import { createTicketSchema } from "./schemas";

describe("createTicketSchema", () => {
  it("accepts a valid support ticket payload", () => {
    const result = createTicketSchema.safeParse({
      title: "Unable to connect to corporate VPN",
      description: "VPN client times out with error 809 after password rotation.",
      category: "Network",
      priority: "High",
      preferredContact: "In-App Portal",
    });

    expect(result.success).toBe(true);
  });

  it("rejects short titles and descriptions", () => {
    const result = createTicketSchema.safeParse({
      title: "VPN",
      description: "Broken",
      category: "Network",
      priority: "Medium",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const flattened = result.error.flatten().fieldErrors;
      expect(flattened.title).toBeDefined();
      expect(flattened.description).toBeDefined();
    }
  });

  it("rejects unsupported ticket priorities and categories", () => {
    const result = createTicketSchema.safeParse({
      title: "Laptop battery drains rapidly",
      description: "Battery drops from 100% to 15% within 30 minutes of unplugged use.",
      category: "Hardware",
      priority: "Urgent",
    });

    expect(result.success).toBe(false);
  });
});
