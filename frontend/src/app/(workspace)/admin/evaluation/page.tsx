import { CheckCircle2, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_EVALUATION_RUNS, DEMO_EVALUATION_TARGETS } from "@/mocks/resolveai-data";

export default function AdminEvaluationPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Evaluation"
        description="Proposed engineering targets for RAG retrieval, citation accuracy, classification, and approvals (not measured yet)."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {DEMO_EVALUATION_TARGETS.map((item) => (
          <Card key={item.metric}>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">{item.metric}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{item.target}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              <Badge variant="outline" className="text-[10px]">
                {item.measured}
              </Badge>
              <p className="text-[11px] text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <span>Evaluation Suites &amp; Targets</span>
          </CardTitle>
          <CardDescription>
            Actual values populate once backend evaluation scripts run against the test dataset.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-muted-foreground">
                  <th className="py-2.5 pr-4 font-medium">Evaluation Metric</th>
                  <th className="py-2.5 pr-4 font-medium">Target</th>
                  <th className="py-2.5 pr-4 font-medium">Measured Status</th>
                  <th className="py-2.5 font-medium">Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {DEMO_EVALUATION_TARGETS.map((row) => (
                  <tr key={row.metric}>
                    <td className="py-3 pr-4 font-medium">{row.metric}</td>
                    <td className="py-3 pr-4 font-mono text-xs font-semibold">{row.target}</td>
                    <td className="py-3 pr-4">
                      <Badge variant="secondary">{row.measured}</Badge>
                    </td>
                    <td className="py-3 text-xs text-muted-foreground">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Evaluation Runs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {DEMO_EVALUATION_RUNS.map((run) => (
              <div key={run.id} className="rounded-lg border p-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{run.suite}</span>
                  <Badge variant="outline">{run.status}</Badge>
                </div>
                <p className="mt-1 text-muted-foreground">
                  {run.sampleCount} test cases • {run.timestamp}
                </p>
                <p className="mt-1 text-muted-foreground">{run.notes}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckCircle2 className="size-4 text-emerald-500" />
              <span>Failed Test Examples</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            <div className="rounded-lg border border-dashed p-4">
              No failed test examples recorded yet. Once FastAPI evaluation scripts execute,
              mismatched citations, low-recall queries, and latency outliers will appear here.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
