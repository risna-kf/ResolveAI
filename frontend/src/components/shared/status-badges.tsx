import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { KnowledgeArticle, TicketPriority, TicketStatus, UserRole } from "@/types/domain";

const STATUS_STYLES: Record<TicketStatus, { pill: string; dot: string }> = {
  Open: {
    pill: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-200",
    dot: "bg-blue-500",
  },
  Assigned: {
    pill: "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200",
    dot: "bg-indigo-500",
  },
  "In Progress": {
    pill: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
    dot: "bg-amber-500",
  },
  "Waiting for Employee": {
    pill: "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-200",
    dot: "bg-orange-500",
  },
  Resolved: {
    pill: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
    dot: "bg-emerald-500",
  },
  Closed: {
    pill: "border-border bg-muted text-muted-foreground",
    dot: "bg-muted-foreground",
  },
};

const PRIORITY_STYLES: Record<TicketPriority, string> = {
  Low: "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200",
  Medium:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
  High: "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-200",
  Critical:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/70 dark:text-red-200",
};

const DOC_STATUS_STYLES: Record<KnowledgeArticle["indexingStatus"], string> = {
  Indexed:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
  Processing:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
  Failed:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/70 dark:text-red-200",
};

const ROLE_LABELS: Record<UserRole, string> = {
  employee: "Employee",
  support: "IT Support",
  admin: "Administrator",
};

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <Badge variant="outline" className={cn("gap-1.5 rounded-full font-medium", style.pill)}>
      <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden="true" />
      <span>{status}</span>
    </Badge>
  );
}

export function TicketPriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <Badge variant="outline" className={cn("rounded-full font-medium", PRIORITY_STYLES[priority])}>
      {priority}
    </Badge>
  );
}

export function DocumentStatusBadge({ status }: { status: KnowledgeArticle["indexingStatus"] }) {
  return (
    <Badge variant="outline" className={cn("rounded-full font-medium", DOC_STATUS_STYLES[status])}>
      {status}
    </Badge>
  );
}

export function RoleBadge({ role }: { role: UserRole }) {
  const roleClass =
    role === "admin"
      ? "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200"
      : role === "support"
        ? "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-200"
        : "border-border bg-muted text-foreground";
  return (
    <Badge variant="outline" className={cn("rounded-full font-medium", roleClass)}>
      {ROLE_LABELS[role]}
    </Badge>
  );
}
