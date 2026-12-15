import { Bot, CheckCircle2, Clock, FileUp, Play, Ticket } from "lucide-react";
import Link from "next/link";
import { StatCard } from "@/components/shared/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { AdminCharts } from "@/features/analytics/components/admin-charts";
import { DEMO_AUDIT_LOGS } from "@/mocks/resolveai-data";

const EVAL_GAUGES = [
  {
    label: "Retrieval Recall@5",
    target: "90%",
    stroke: "#10b981",
    dash: "102 113",
  },
  {
    label: "Citation correctness",
    target: "95%",
    stroke: "#4f46e5",
    dash: "107 113",
  },
  {
    label: "Classification macro-F1",
    target: "85%",
    stroke: "#8b5cf6",
    dash: "96 113",
  },
  {
    label: "Agent completion",
    target: "90%",
    stroke: "#0ea5e9",
    dash: "102 113",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Enterprise Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Illustrative 30-day overview of support volume, AI evaluation targets, and audit logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/knowledge" className={buttonVariants({ variant: "outline" })}>
            <FileUp className="size-4" />
            <span>Knowledge Base</span>
          </Link>
          <Link href="/admin/evaluation" className={buttonVariants({ variant: "default" })}>
            <Play className="size-4" />
            <span>AI Evaluation</span>
          </Link>
        </div>
      </div>

      <section
        aria-label="Platform governance metrics"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <StatCard label="Total tickets" value={248} hint="Sample 30d data" icon={Ticket} />
        <StatCard
          label="Resolved tickets"
          value={206}
          hint="Sample 30d data"
          icon={CheckCircle2}
          accent="success"
        />
        <StatCard
          label="AI self-service resolution"
          value="72%"
          hint="Sample deflection"
          icon={Bot}
          accent="coral"
        />
        <StatCard
          label="Average resolution time"
          value="2.4h"
          hint="Sample SLA"
          icon={Clock}
          accent="info"
        />
      </section>

      <AdminCharts />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface-lowest p-5 lg:col-span-6">
          <header className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-base font-semibold">AI Evaluation Targets</h2>
              <p className="text-xs text-muted-foreground">
                Engineering targets (not measured yet)
              </p>
            </div>
            <Link
              href="/admin/evaluation"
              className="text-xs font-medium text-primary hover:underline"
            >
              Details
            </Link>
          </header>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {EVAL_GAUGES.map((gauge) => (
              <div
                key={gauge.label}
                className="flex items-center gap-3.5 rounded-lg border border-border bg-surface-low/60 p-3.5"
              >
                <svg className="size-12 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                  <circle
                    cx="24"
                    cy="24"
                    r="18"
                    className="stroke-border"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="18"
                    stroke={gauge.stroke}
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={gauge.dash}
                    strokeLinecap="round"
                    transform="rotate(-90 24 24)"
                  />
                </svg>
                <div>
                  <p className="font-heading text-lg font-semibold tabular-nums">{gauge.target}</p>
                  <p className="text-xs text-muted-foreground">{gauge.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-xl border border-border bg-surface-lowest p-5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold">Recent Audit Logs</h2>
            <Link
              href="/admin/audit-logs"
              className="text-xs font-medium text-primary hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="divide-y divide-border text-xs">
            {DEMO_AUDIT_LOGS.map((log) => (
              <div key={log.id} className="flex items-start justify-between gap-3 py-2.5">
                <div>
                  <p className="font-medium">{log.action}</p>
                  <p className="text-muted-foreground">
                    {log.actor} • {log.category}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
                  {log.timestamp.split(" ")[1]}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
