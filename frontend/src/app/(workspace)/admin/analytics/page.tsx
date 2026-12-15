import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { AdminCharts } from "@/features/analytics/components/admin-charts";
import { SupportCharts } from "@/features/analytics/components/support-charts";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal"
        title="Enterprise Analytics"
        description="Support volume trends, issue category breakdown, and team resolution insights."
      />
      <IllustrativeBanner message="Charts display illustrative dataset values from the UI specification until backend analytics queries are connected." />
      <AdminCharts />
      <SupportCharts />
    </div>
  );
}
