import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  accent?: "default" | "coral" | "success" | "warning" | "info";
  sparklinePath?: string;
}

const ACCENT_ICON_COLOR: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "text-muted-foreground",
  coral: "text-primary",
  success: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
  info: "text-sky-600 dark:text-sky-400",
};

export function StatCard({ label, value, hint, icon: Icon, accent = "default" }: StatCardProps) {
  return (
    <Card className="flex h-full flex-col justify-between gap-2 rounded-lg border bg-card py-4 shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-4 py-0">
        <span className="truncate text-xs font-medium text-muted-foreground">{label}</span>
        {Icon ? <Icon className={cn("size-4 shrink-0", ACCENT_ICON_COLOR[accent])} /> : null}
      </CardHeader>
      <CardContent className="px-4 py-0">
        <p className="font-heading text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
        {hint ? <p className="mt-0.5 truncate text-xs text-muted-foreground">{hint}</p> : null}
      </CardContent>
    </Card>
  );
}
