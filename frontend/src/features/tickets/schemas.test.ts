import { describe, expect, it } from "vitest";
import { createTicketSchema } from "./schemas";

describe("createTicketSchema", () => {
  it("accepts a valid support ticket payload", () => {
    const result = createTicketSchema.safeParse({
      title: "Unable to connect to corporate VPN",
      description: "VPN client times out with error 809 after password rotation.",
      category: "network",
      priority: "high",
    });

    expect(result.success).toBe(true);
  });

  it("rejects short titles and descriptions", () => {
    const result = createTicketSchema.safeParse({
      title: "VPN",
      description: "Broken",
      category: "network",
      priority: "medium",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const flattened = result.error.flatten().fieldErrors;
      expect(flattened.title).toBeDefined();
      expect(flattened.description).toBeDefined();
    }
  });

  it("rejects unsupported ticket priorities", () => {
    const result = createTicketSchema.safeParse({
      title: "Laptop battery drains rapidly",
      description: "Battery drops from 100% to 15% within 30 minutes of unplugged use.",
      category: "hardware",
      priority: "critical",
    });

    expect(result.success).toBe(false);
  });
});
