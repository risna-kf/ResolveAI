import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { KnowledgeArticle, TicketPriority, TicketStatus, UserRole } from "@/types/domain";

const STATUS_STYLES: Record<TicketStatus, string> = {
  Open: "border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300",
  Assigned: "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300",
  "In Progress": "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "Waiting for Employee": "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  Resolved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Closed: "border-border bg-muted text-muted-foreground",
};

const PRIORITY_STYLES: Record<TicketPriority, string> = {
  Low: "border-border bg-muted text-muted-foreground",
  Medium: "border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300",
  High: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Critical: "border-destructive/40 bg-destructive/10 text-destructive",
};

const DOC_STATUS_STYLES: Record<KnowledgeArticle["indexingStatus"], string> = {
  Indexed: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Processing: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Failed: "border-destructive/40 bg-destructive/10 text-destructive",
};

const ROLE_LABELS: Record<UserRole, string> = {
  employee: "Employee",
  support: "IT Support",
  admin: "Administrator",
};

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  return (
    <Badge variant="outline" className={cn("font-medium", STATUS_STYLES[status])}>
      {status}
    </Badge>
  );
}

export function TicketPriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <Badge variant="outline" className={cn("font-medium", PRIORITY_STYLES[priority])}>
      {priority}
    </Badge>
  );
}

export function DocumentStatusBadge({ status }: { status: KnowledgeArticle["indexingStatus"] }) {
  return (
    <Badge variant="outline" className={cn("font-medium", DOC_STATUS_STYLES[status])}>
      {status}
    </Badge>
  );
}

export function RoleBadge({ role }: { role: UserRole }) {
  return (
    <Badge variant="secondary" className="font-medium">
      {ROLE_LABELS[role]}
    </Badge>
  );
}
