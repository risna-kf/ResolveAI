"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const WORKLOAD_DATA = [
  { day: "Mon", assigned: 9, resolved: 7 },
  { day: "Tue", assigned: 12, resolved: 10 },
  { day: "Wed", assigned: 8, resolved: 9 },
  { day: "Thu", assigned: 14, resolved: 11 },
  { day: "Fri", assigned: 10, resolved: 8 },
];

const CATEGORY_DISTRIBUTION = [
  { name: "Network", count: 14, color: "#6366f1" },
  { name: "Access", count: 11, color: "#8b5cf6" },
  { name: "Software", count: 9, color: "#10b981" },
  { name: "Hardware", count: 6, color: "#f59e0b" },
];

export function SupportCharts() {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle>Queue Workload (Illustrative)</CardTitle>
          <CardDescription>Assigned vs. resolved incidents across the current week</CardDescription>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WORKLOAD_DATA}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="day" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="assigned" name="Assigned" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="resolved" name="Resolved" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle>Category Distribution (Illustrative)</CardTitle>
          <CardDescription>Active queue split by IT domain</CardDescription>
        </CardHeader>
        <CardContent className="flex h-64 items-center gap-4">
          <div className="h-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_DISTRIBUTION}
                  dataKey="count"
                  nameKey="name"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {CATEGORY_DISTRIBUTION.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 text-xs">
            {CATEGORY_DISTRIBUTION.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-muted-foreground">{item.name}</span>
                <span className="font-semibold">{item.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
