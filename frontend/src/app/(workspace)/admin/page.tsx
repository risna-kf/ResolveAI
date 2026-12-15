import { Bot, CheckCircle2, Clock, Ticket } from "lucide-react";
import Link from "next/link";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { AdminCharts } from "@/features/analytics/components/admin-charts";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal"
        title="Enterprise Overview"
        description="Monitor organisational support volume, RAG knowledge health, agent workflows, and AI reliability."
        actions={
          <>
            <Link href="/admin/evaluation" className={buttonVariants({ variant: "default" })}>
              AI Evaluation Centre
            </Link>
            <Link href="/admin/knowledge" className={buttonVariants({ variant: "outline" })}>
              Manage Knowledge
            </Link>
          </>
        }
      />

      <IllustrativeBanner message="Illustrative last-30-days overview. Production metrics will populate from actual FastAPI and PostgreSQL records." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total tickets"
          value={248}
          hint="Illustrative 30-day volume"
          icon={Ticket}
        />
        <StatCard
          label="Resolved tickets"
          value={206}
          hint="Illustrative resolution count"
          icon={CheckCircle2}
        />
        <StatCard
          label="AI self-service resolution"
          value="72%"
          hint="Illustrative deflection metric"
          icon={Bot}
        />
        <StatCard
          label="Average resolution time"
          value="2.4h"
          hint="Illustrative turnaround"
          icon={Clock}
        />
      </div>

      <AdminCharts />
    </div>
  );
}
