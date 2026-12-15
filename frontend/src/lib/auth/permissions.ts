import type { UserRole } from "@/types/domain";

export type PermissionAction =
  | "access_ai_assistant"
  | "upload_error_screenshots"
  | "search_authorised_knowledge"
  | "create_own_tickets"
  | "view_own_tickets"
  | "view_support_queue"
  | "assign_tickets"
  | "change_ticket_priority"
  | "resolve_assigned_tickets"
  | "write_internal_notes"
  | "manage_knowledge_documents"
  | "invite_deactivate_users"
  | "assign_security_roles"
  | "configure_ai_workflows"
  | "view_ai_evaluation"
  | "view_org_analytics"
  | "view_audit_logs";

const ROLE_PERMISSIONS: Record<UserRole, ReadonlySet<PermissionAction>> = {
  employee: new Set<PermissionAction>([
    "access_ai_assistant",
    "upload_error_screenshots",
    "search_authorised_knowledge",
    "create_own_tickets",
    "view_own_tickets",
  ]),
  support: new Set<PermissionAction>([
    "access_ai_assistant",
    "upload_error_screenshots",
    "search_authorised_knowledge",
    "create_own_tickets",
    "view_own_tickets",
    "view_support_queue",
    "assign_tickets",
    "change_ticket_priority",
    "resolve_assigned_tickets",
    "write_internal_notes",
  ]),
  admin: new Set<PermissionAction>([
    "access_ai_assistant",
    "upload_error_screenshots",
    "search_authorised_knowledge",
    "create_own_tickets",
    "view_own_tickets",
    "view_support_queue",
    "assign_tickets",
    "change_ticket_priority",
    "resolve_assigned_tickets",
    "write_internal_notes",
    "manage_knowledge_documents",
    "invite_deactivate_users",
    "assign_security_roles",
    "configure_ai_workflows",
    "view_ai_evaluation",
    "view_org_analytics",
    "view_audit_logs",
  ]),
};

export function hasPermission(role: UserRole, action: PermissionAction): boolean {
  return ROLE_PERMISSIONS[role].has(action);
}
