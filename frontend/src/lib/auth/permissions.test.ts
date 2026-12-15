import { describe, expect, it } from "vitest";
import { hasPermission } from "./permissions";

describe("role-based permission boundaries", () => {
  it("allows employees to use AI assistant, knowledge search, and own tickets only", () => {
    expect(hasPermission("employee", "access_ai_assistant")).toBe(true);
    expect(hasPermission("employee", "create_own_tickets")).toBe(true);
    expect(hasPermission("employee", "view_support_queue")).toBe(false);
    expect(hasPermission("employee", "manage_knowledge_documents")).toBe(false);
    expect(hasPermission("employee", "view_ai_evaluation")).toBe(false);
  });

  it("allows IT support to manage tickets and internal notes without admin governance", () => {
    expect(hasPermission("support", "view_support_queue")).toBe(true);
    expect(hasPermission("support", "assign_tickets")).toBe(true);
    expect(hasPermission("support", "write_internal_notes")).toBe(true);
    expect(hasPermission("support", "invite_deactivate_users")).toBe(false);
    expect(hasPermission("support", "view_audit_logs")).toBe(false);
  });

  it("grants administrators governance and evaluation permissions", () => {
    expect(hasPermission("admin", "manage_knowledge_documents")).toBe(true);
    expect(hasPermission("admin", "configure_ai_workflows")).toBe(true);
    expect(hasPermission("admin", "view_ai_evaluation")).toBe(true);
    expect(hasPermission("admin", "view_audit_logs")).toBe(true);
  });
});
