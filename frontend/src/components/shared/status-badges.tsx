import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { KnowledgeArticle, TicketPriority, TicketStatus, UserRole } from "@/types/domain";

const STATUS_STYLES: Record<TicketStatus, { pill: string; dot: string }> = {
  Open: {
    pill: "border-transparent bg-blue-950/60 text-blue-200 dark:bg-[#172554] dark:text-[#BFDBFE] light:bg-blue-100",
    dot: "bg-[#60A5FA]",
  },
  Assigned: {
    pill: "border-transparent bg-slate-800/80 text-slate-200 dark:bg-[#1E293B] dark:text-[#B9C7E0]",
    dot: "bg-[#B9C7E0]",
  },
  "In Progress": {
    pill: "border-transparent bg-amber-950/70 text-amber-200 dark:bg-[#422006] dark:text-[#FDE68A]",
    dot: "bg-[#FBBF24]",
  },
  "Waiting for Employee": {
    pill: "border-transparent bg-orange-950/70 text-orange-200 dark:bg-[#7C2D12] dark:text-[#FFEDD5]",
    dot: "bg-[#FF8A5B]",
  },
  Resolved: {
    pill: "border-transparent bg-emerald-950/70 text-emerald-200 dark:bg-[#0B3B24] dark:text-[#86EFAC]",
    dot: "bg-[#34D399]",
  },
  Closed: {
    pill: "border-border bg-muted text-muted-foreground",
    dot: "bg-muted-foreground",
  },
};

const PRIORITY_STYLES: Record<TicketPriority, string> = {
  Low: "border-transparent bg-[#172554]/80 text-[#BFDBFE]",
  Medium: "border-transparent bg-[#422006]/85 text-[#FDE68A]",
  High: "border-transparent bg-[#7C2D12]/85 text-[#FFEDD5]",
  Critical: "border-transparent bg-[#7F1D1D] text-[#FECACA]",
};

const DOC_STATUS_STYLES: Record<KnowledgeArticle["indexingStatus"], string> = {
  Indexed: "border-transparent bg-[#0B3B24] text-[#86EFAC]",
  Processing: "border-transparent bg-[#422006] text-[#FDE68A]",
  Failed: "border-transparent bg-[#7F1D1D] text-[#FECACA]",
};

const ROLE_LABELS: Record<UserRole, string> = {
  employee: "Employee",
  support: "IT Support",
  admin: "Administrator",
};

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <Badge variant="outline" className={cn("gap-1.5 rounded-sm font-medium", style.pill)}>
      <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden="true" />
      <span>{status}</span>
    </Badge>
  );
}

export function TicketPriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <Badge variant="outline" className={cn("rounded-sm font-medium", PRIORITY_STYLES[priority])}>
      {priority}
    </Badge>
  );
}

export function DocumentStatusBadge({ status }: { status: KnowledgeArticle["indexingStatus"] }) {
  return (
    <Badge variant="outline" className={cn("rounded-sm font-medium", DOC_STATUS_STYLES[status])}>
      {status}
    </Badge>
  );
}

export function RoleBadge({ role }: { role: UserRole }) {
  const roleClass =
    role === "admin"
      ? "border-transparent bg-coral-container text-coral-container-foreground"
      : role === "support"
        ? "border-transparent bg-[#172554] text-[#BFDBFE]"
        : "border-border bg-surface-container text-foreground";
  return (
    <Badge variant="outline" className={cn("rounded-sm font-medium", roleClass)}>
      {ROLE_LABELS[role]}
    </Badge>
  );
}
