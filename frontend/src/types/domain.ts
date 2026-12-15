export type UserRole = "employee" | "support" | "admin";

export type TicketStatus =
  "Open" | "Assigned" | "In Progress" | "Waiting for Employee" | "Resolved" | "Closed";

export type TicketPriority = "Low" | "Medium" | "High" | "Critical";

export type TicketCategory =
  "Hardware" | "Software" | "Network" | "Account & Access" | "Email" | "Security" | "Other";

export interface TicketTimelineEvent {
  id: string;
  author: string;
  authorRole: UserRole | "ai";
  timestamp: string;
  message: string;
  isInternalNote?: boolean;
}

export interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  requesterName: string;
  requesterEmail: string;
  requesterDepartment: string;
  assignedTeam: string;
  assignedEngineer?: string;
  createdAt: string;
  updatedAt: string;
  aiSummary: string;
  troubleshootingHistory: string[];
  attachments: string[];
  suggestedKnowledgeIds: string[];
  timeline: TicketTimelineEvent[];
  resolutionSummary?: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: TicketCategory;
  summary: string;
  content: string[];
  sourceFile: string;
  version: string;
  updatedAt: string;
  indexingStatus: "Indexed" | "Processing" | "Failed";
  chunks: number;
  details: string;
  fileType: "PDF" | "TXT" | "Markdown";
  accessScope: "All Employees" | "IT Support & Admin" | "Admin Only";
  relatedIds: string[];
}

export interface ConversationSource {
  articleId: string;
  title: string;
  sourceFile: string;
  pageLabel: string;
  excerpt: string;
}

export interface SuggestedTicketDraft {
  subject: string;
  category: TicketCategory;
  priority: TicketPriority;
  assignedTeam: string;
  summary: string;
}

export interface AssistantChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  attachmentName?: string;
  actionStatus?: string;
  steps?: string[];
  sources?: ConversationSource[];
  suggestedTicket?: SuggestedTicketDraft;
  feedback?: "helpful" | "not_helpful";
}

export interface AssistantConversation {
  id: string;
  title: string;
  category: TicketCategory;
  updatedAt: string;
  status: "Active" | "Resolved" | "Escalated";
  relatedTicketIds: string[];
  messages: AssistantChatMessage[];
}

export interface OrganizationUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: "Active" | "Invited" | "Deactivated";
  lastActive: string;
}

export interface SupportTeam {
  id: string;
  name: string;
  lead: string;
  memberCount: number;
  categories: TicketCategory[];
  openQueueCount: number;
  slaTarget: string;
}

export interface AgentWorkflowRun {
  id: string;
  conversationId: string;
  employeeName: string;
  status: "Completed" | "Awaiting Approval" | "Escalated" | "Failed";
  toolCalls: string[];
  approvalEvent: string;
  timestamp: string;
  durationMs: number;
  errorSummary?: string;
}

export interface EvaluationMetricTarget {
  metric: string;
  target: string;
  measured: string;
  description: string;
}

export interface EvaluationRunRecord {
  id: string;
  suite: string;
  timestamp: string;
  status: "Pending Integration" | "Baseline Ready";
  sampleCount: number;
  notes: string;
}

export interface AuditLogItem {
  id: string;
  actor: string;
  actorRole: UserRole;
  action: string;
  target: string;
  category: "Authentication" | "Tickets" | "Knowledge" | "AI Config" | "RBAC";
  timestamp: string;
  outcome: "Allowed" | "Denied";
}

export interface WorkspaceNotification {
  id: string;
  portal: UserRole;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  href: string;
}
