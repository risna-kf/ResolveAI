"use client";

import { Settings } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminSettingsPage() {
  const [orgName, setOrgName] = useState("ResolveAI Enterprise");
  const [domain, setDomain] = useState("resolveai.demo");

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    toast.success("Organisation settings saved (preview)");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal"
        title="Organisation Settings"
        description="Single-organisation boundary configuration, support domain, and SLA defaults."
      />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="size-4" />
            <span>Single-Organisation Workspace</span>
          </CardTitle>
          <CardDescription>
            ResolveAI operates for one organisation with Employee, IT Support, and Administrator
            portals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="org-name">Organisation Name</Label>
              <Input id="org-name" value={orgName} onChange={(e) => setOrgName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="org-domain">Verified Email Domain</Label>
              <Input id="org-domain" value={domain} onChange={(e) => setDomain(e.target.value)} />
            </div>
            <Button type="submit">Save Organisation Settings</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
