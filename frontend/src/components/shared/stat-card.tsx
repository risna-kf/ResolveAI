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
  coral: "text-coral",
  success: "text-emerald-500",
  warning: "text-amber-400",
  info: "text-sky-400",
};

const ACCENT_VALUE_COLOR: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "text-foreground",
  coral: "text-coral",
  success: "text-emerald-500",
  warning: "text-foreground",
  info: "text-foreground",
};

const ACCENT_STROKE: Record<NonNullable<StatCardProps["accent"]>, string> = {
  default: "text-primary",
  coral: "text-coral",
  success: "text-emerald-500",
  warning: "text-amber-400",
  info: "text-sky-400",
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = "default",
  sparklinePath = "M2 18L10 15L18 17L26 10L34 12L46 4",
}: StatCardProps) {
  return (
    <Card
      className={cn(
        "flex h-full flex-col justify-between gap-2 rounded-md border py-4",
        accent === "coral" && "border-coral/70"
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-4 py-0">
        <span className="truncate text-xs font-medium text-muted-foreground">{label}</span>
        {Icon ? <Icon className={cn("size-4 shrink-0", ACCENT_ICON_COLOR[accent])} /> : null}
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-2 px-4 py-0">
        <div className="min-w-0">
          <p
            className={cn(
              "font-heading text-2xl font-semibold tracking-tight tabular-nums",
              ACCENT_VALUE_COLOR[accent]
            )}
          >
            {value}
          </p>
          {hint ? (
            <p className="truncate text-xs text-muted-foreground tabular-nums">{hint}</p>
          ) : null}
        </div>
        <svg
          className={cn("h-6 w-12 shrink-0", ACCENT_STROKE[accent])}
          viewBox="0 0 48 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d={sparklinePath}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </CardContent>
    </Card>
  );
}
