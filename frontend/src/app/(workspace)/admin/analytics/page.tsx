import { PageHeader } from "@/components/shared/page-header";
import { AdminCharts } from "@/features/analytics/components/admin-charts";
import { SupportCharts } from "@/features/analytics/components/support-charts";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Analytics"
        description="Illustrative support volume trends, category breakdown, and team resolution insights."
      />
      <AdminCharts />
      <SupportCharts />
    </div>
  );
}
