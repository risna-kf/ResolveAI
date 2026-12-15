import { ArrowRight, Workflow } from "lucide-react";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_WORKFLOW_RUNS, DEMO_WORKFLOW_STEPS } from "@/mocks/resolveai-data";

export default function AdminWorkflowsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal • LangGraph"
        title="Agent Workflows"
        description="Read-only visualisation of the controlled LangGraph escalation pipeline and recent execution history."
      />

      <IllustrativeBanner message="Read-only workflow view per specification boundary: tracks tool calls, human approval events, execution status, and error summaries." />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Workflow className="size-4 text-indigo-500" />
            <span>Controlled LangGraph Escalation Path</span>
          </CardTitle>
          <CardDescription>
            Each step enforces grounded retrieval and explicit employee approval before ticket
            execution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-4 xl:grid-cols-7">
            {DEMO_WORKFLOW_STEPS.map((node, idx) => (
              <div key={node.step} className="relative rounded-xl border bg-muted/30 p-3.5">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {node.step}
                  </Badge>
                  {idx < DEMO_WORKFLOW_STEPS.length - 1 ? (
                    <ArrowRight className="hidden size-3.5 text-muted-foreground xl:block" />
                  ) : null}
                </div>
                <p className="mt-2 text-xs font-semibold">{node.title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{node.detail}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Agent Execution History (Illustrative)</CardTitle>
          <CardDescription>
            Recent workflow runs, tool invocations, approval events, and error summaries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-muted-foreground">
                  <th className="py-2.5 pr-4 font-medium">Run ID</th>
                  <th className="py-2.5 pr-4 font-medium">Employee</th>
                  <th className="py-2.5 pr-4 font-medium">Status</th>
                  <th className="py-2.5 pr-4 font-medium">Tool Calls</th>
                  <th className="py-2.5 pr-4 font-medium">Approval Event</th>
                  <th className="py-2.5 pr-4 font-medium">Latency</th>
                  <th className="py-2.5 font-medium">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {DEMO_WORKFLOW_RUNS.map((run) => (
                  <tr key={run.id} className="hover:bg-muted/40">
                    <td className="py-3 pr-4 font-mono text-xs font-medium">{run.id}</td>
                    <td className="py-3 pr-4 text-xs">{run.employeeName}</td>
                    <td className="py-3 pr-4">
                      <Badge
                        variant={
                          run.status === "Failed"
                            ? "destructive"
                            : run.status === "Completed"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {run.status}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex flex-wrap gap-1">
                        {run.toolCalls.map((tool) => (
                          <code
                            key={tool}
                            className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]"
                          >
                            {tool}
                          </code>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">
                      <p>{run.approvalEvent}</p>
                      {run.errorSummary ? (
                        <p className="mt-0.5 text-[11px] text-destructive">{run.errorSummary}</p>
                      ) : null}
                    </td>
                    <td className="py-3 pr-4 text-xs tabular-nums text-muted-foreground">
                      {run.durationMs} ms
                    </td>
                    <td className="py-3 text-xs text-muted-foreground">{run.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
