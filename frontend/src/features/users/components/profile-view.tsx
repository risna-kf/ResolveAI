"use client";

import { ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { RoleBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UserRole } from "@/types/domain";

interface ProfileViewProps {
  portalRole: UserRole;
  name: string;
  email: string;
  department: string;
}

export function ProfileView({ portalRole, name, email, department }: ProfileViewProps) {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [inAppAlerts, setInAppAlerts] = useState(true);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Account Preferences"
        title="My Profile"
        description="Manage personal workspace details and internal notification preferences."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="size-4" />
              <span>Organisational Identity</span>
            </CardTitle>
            <CardDescription>
              Assigned role and directory metadata are governed by Administrators in Phase 04.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profile-name">Full Name</Label>
              <Input id="profile-name" defaultValue={name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-email">Work Email</Label>
              <Input id="profile-email" value={email} disabled />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="profile-dept">Department</Label>
                <Input id="profile-dept" value={department} disabled />
              </div>
              <div className="space-y-2">
                <Label>Assigned Security Role</Label>
                <div className="flex h-8 items-center gap-2">
                  <RoleBadge role={portalRole} />
                  <ShieldCheck className="size-4 text-emerald-500" />
                </div>
              </div>
            </div>
            <Button
              type="button"
              onClick={() =>
                toast.success("Profile preferences saved (preview)", {
                  description: "Preferences will persist to Supabase in Phase 04.",
                })
              }
            >
              Save Preferences
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Choose how ResolveAI delivers ticket updates.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <label className="flex items-center justify-between gap-3 rounded-lg border p-3">
              <div>
                <p className="font-medium">Email Updates</p>
                <p className="text-xs text-muted-foreground">
                  Ticket assignment, engineer replies, and resolution emails.
                </p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="size-4 accent-indigo-600"
              />
            </label>

            <label className="flex items-center justify-between gap-3 rounded-lg border p-3">
              <div>
                <p className="font-medium">In-App Notifications</p>
                <p className="text-xs text-muted-foreground">
                  Badge alerts in the top navigation bar.
                </p>
              </div>
              <input
                type="checkbox"
                checked={inAppAlerts}
                onChange={(e) => setInAppAlerts(e.target.checked)}
                className="size-4 accent-indigo-600"
              />
            </label>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
