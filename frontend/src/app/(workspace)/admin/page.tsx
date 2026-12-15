import { Bot, CheckCircle2, Clock, FileUp, Play, Ticket } from "lucide-react";
import Link from "next/link";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { StatCard } from "@/components/shared/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { AdminCharts } from "@/features/analytics/components/admin-charts";
import { DEMO_AUDIT_LOGS } from "@/mocks/resolveai-data";

const EVAL_GAUGES = [
  {
    label: "Retrieval Recall@5",
    target: "90%",
    stroke: "#34D399",
    dash: "102 113",
  },
  {
    label: "Citation correctness",
    target: "95%",
    stroke: "#FF8A5B",
    dash: "107 113",
  },
  {
    label: "Classification macro-F1",
    target: "85%",
    stroke: "#B9C7E0",
    dash: "96 113",
  },
  {
    label: "Agent completion",
    target: "90%",
    stroke: "#60A5FA",
    dash: "102 113",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header matching Stitch zip3 */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-[28px] leading-[34px] font-semibold tracking-tight">
            Enterprise Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Monitor support volume, RAG retrieval targets, AI configuration, and system audit
            trails.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/knowledge"
            className={buttonVariants({ variant: "outline", className: "rounded-sm" })}
          >
            <FileUp className="size-4" />
            <span>Index manual</span>
          </Link>
          <Link
            href="/admin/evaluation"
            className="inline-flex items-center gap-1.5 rounded-sm bg-coral px-3.5 py-2 text-[13px] font-semibold text-coral-foreground transition-opacity hover:opacity-90"
          >
            <Play className="size-4" />
            <span>AI Evaluation</span>
          </Link>
        </div>
      </div>

      <IllustrativeBanner message="Illustrative last-30-days overview (Master Guide Section 07.1). Production metrics will populate from FastAPI and PostgreSQL records." />

      {/* 4-Metric Strip with Sparklines (Master Guide Section 07.1 values) */}
      <section
        aria-label="Platform governance metrics"
        className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4"
      >
        <StatCard
          label="Total tickets"
          value={248}
          hint="Illustrative 30d"
          icon={Ticket}
          sparklinePath="M2 19L12 16L22 14L32 8L46 4"
        />
        <StatCard
          label="Resolved tickets"
          value={206}
          hint="Illustrative 30d"
          icon={CheckCircle2}
          accent="success"
          sparklinePath="M2 12L12 10L22 9L32 6L46 5"
        />
        <StatCard
          label="AI self-service resolution"
          value="72%"
          hint="Illustrative deflection"
          icon={Bot}
          accent="coral"
          sparklinePath="M2 17L12 13L22 11L32 7L46 5"
        />
        <StatCard
          label="Average resolution time"
          value="2.4h"
          hint="Illustrative SLA"
          icon={Clock}
          accent="info"
          sparklinePath="M2 20L12 16L22 14L32 10L46 6"
        />
      </section>

      {/* Eval Scorecard (6 cols) + Security & AI Audit Logs (6 cols) matching Stitch zip3 */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6 lg:col-span-6">
          <header className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-base font-semibold">
                LLM &amp; RAG evaluation targets
              </h2>
              <p className="text-xs text-muted-foreground">
                Proposed engineering targets — not measured until backend suite runs
              </p>
            </div>
            <span className="font-mono text-[11px] text-amber-400">TARGETS</span>
          </header>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {EVAL_GAUGES.map((gauge) => (
              <div
                key={gauge.label}
                className="flex items-center gap-3.5 rounded-sm border border-border bg-surface-low p-3.5"
              >
                <svg className="size-12 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="24" r="18" stroke="#2A374A" strokeWidth="4" fill="none" />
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

        <section className="flex flex-col gap-2.5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold">Security &amp; AI audit logs</h2>
            <Link
              href="/admin/audit-logs"
              className="font-mono text-[11px] text-primary hover:underline"
            >
              View all logs
            </Link>
          </div>

          <div className="w-full overflow-x-auto rounded-md border border-border bg-surface-lowest">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface-low text-xs font-medium text-muted-foreground">
                  <th className="px-4 py-2.5">Time</th>
                  <th className="px-4 py-2.5">Action</th>
                  <th className="px-4 py-2.5">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {DEMO_AUDIT_LOGS.map((log) => (
                  <tr key={log.id} className="transition-colors hover:bg-surface-low">
                    <td className="px-4 py-3 font-mono text-[11px] whitespace-nowrap text-muted-foreground tabular-nums">
                      {log.timestamp.split(" ")[1]}
                    </td>
                    <td className="px-4 py-3">{log.action}</td>
                    <td className="px-4 py-3 font-mono text-[11px] whitespace-nowrap text-coral">
                      {log.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Recharts Volume & Category Charts (Master Guide Section 07.1) */}
      <AdminCharts />
    </div>
  );
}
