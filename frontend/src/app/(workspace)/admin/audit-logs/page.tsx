"use client";

import { Search, Settings } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { RoleBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DEMO_AUDIT_LOGS } from "@/mocks/resolveai-data";
import type { AuditLogItem } from "@/types/domain";

const CATEGORIES: Array<"All" | AuditLogItem["category"]> = [
  "All",
  "Authentication",
  "Tickets",
  "Knowledge",
  "AI Config",
  "RBAC",
];

export default function AdminAuditLogsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | AuditLogItem["category"]>("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DEMO_AUDIT_LOGS.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesSearch =
        !q ||
        item.actor.toLowerCase().includes(q) ||
        item.action.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        description="Trail of security actions, RBAC checks, knowledge updates, and AI changes."
        actions={
          <Link href="/admin/settings" className={buttonVariants({ variant: "outline" })}>
            <Settings className="size-4" />
            <span>Org Settings</span>
          </Link>
        }
      />

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actor, action, or target..."
              className="pl-8"
            />
          </div>
          <select
            aria-label="Filter audit category"
            value={category}
            onChange={(e) => setCategory(e.target.value as "All" | AuditLogItem["category"])}
            className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                Category: {cat}
              </option>
            ))}
          </select>
        </CardHeader>

        <CardContent>
          {filtered.length === 0 ? (
            <EmptyState
              title="No matching audit events"
              description="Adjust your search query or category filter."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-muted-foreground">
                    <th className="py-2.5 pr-4 font-medium">Actor</th>
                    <th className="py-2.5 pr-4 font-medium">Role</th>
                    <th className="py-2.5 pr-4 font-medium">Action</th>
                    <th className="py-2.5 pr-4 font-medium">Category</th>
                    <th className="py-2.5 pr-4 font-medium">Outcome</th>
                    <th className="py-2.5 font-medium">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-muted/40">
                      <td className="py-3 pr-4 font-medium">{item.actor}</td>
                      <td className="py-3 pr-4">
                        <RoleBadge role={item.actorRole} />
                      </td>
                      <td className="py-3 pr-4 text-xs">
                        <p>{item.action}</p>
                        <p className="text-muted-foreground">Target: {item.target}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <Badge variant="outline">{item.category}</Badge>
                      </td>
                      <td className="py-3 pr-4">
                        <Badge variant={item.outcome === "Allowed" ? "secondary" : "destructive"}>
                          {item.outcome}
                        </Badge>
                      </td>
                      <td className="py-3 text-xs text-muted-foreground">{item.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
