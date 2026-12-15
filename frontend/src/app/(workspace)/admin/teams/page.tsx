import { Building2, Users } from "lucide-react";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_TEAMS } from "@/mocks/resolveai-data";

export default function AdminTeamsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal"
        title="Departments & Teams"
        description="Manage IT support team structures, routing categories, and SLA targets."
      />
      <IllustrativeBanner />

      <div className="grid gap-4 md:grid-cols-3">
        {DEMO_TEAMS.map((team) => (
          <Card key={team.id}>
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                  <Building2 className="size-4" />
                </span>
                <Badge variant="outline">{team.slaTarget}</Badge>
              </div>
              <CardTitle>{team.name}</CardTitle>
              <CardDescription>Team Lead: {team.lead}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="size-3.5" />
                  <span>Engineers</span>
                </span>
                <span className="font-semibold">{team.memberCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Open Queue</span>
                <span className="font-semibold">{team.openQueueCount}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {team.categories.map((cat) => (
                  <Badge key={cat} variant="secondary" className="text-[10px]">
                    {cat}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
