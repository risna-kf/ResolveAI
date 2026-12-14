import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export interface PlaceholderMetric {
  label: string;
  value: string;
  hint: string;
}

interface FeaturePlaceholderProps {
  title: string;
  description: string;
  portalLabel: string;
  phaseBadge?: string;
  metrics?: PlaceholderMetric[];
  plannedCapabilities?: string[];
  primaryAction?: {
    label: string;
    href: string;
  };
}

export function FeaturePlaceholder({
  title,
  description,
  portalLabel,
  phaseBadge = "Frontend Foundation",
  metrics = [],
  plannedCapabilities = [],
  primaryAction,
}: FeaturePlaceholderProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant="outline">{portalLabel}</Badge>
            <Badge variant="secondary">{phaseBadge}</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        {primaryAction ? (
          <Link href={primaryAction.href} className={buttonVariants({ variant: "default" })}>
            {primaryAction.label}
          </Link>
        ) : null}
      </div>

      {metrics.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.label}>
              <CardHeader className="pb-2">
                <CardDescription>{metric.label}</CardDescription>
                <CardTitle className="text-2xl">{metric.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{metric.hint}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Module Architecture Ready</CardTitle>
          <CardDescription>
            This workspace view is wired into the modular Next.js App Router shell. Backend API
            queries, authentication guards, and live workflows will connect in upcoming phases.
          </CardDescription>
        </CardHeader>
        {plannedCapabilities.length > 0 ? (
          <CardContent>
            <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {plannedCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-2 rounded-lg border bg-muted/30 p-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        ) : null}
      </Card>
    </div>
  );
}
