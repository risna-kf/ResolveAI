"use client";

import { Plus, Search, ShieldOff } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { PageHeader } from "@/components/shared/page-header";
import { RoleBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEMO_USERS } from "@/mocks/resolveai-data";
import type { OrganizationUser, UserRole } from "@/types/domain";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<OrganizationUser[]>(DEMO_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"All" | UserRole>("All");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteDept, setInviteDept] = useState("Engineering");
  const [inviteRole, setInviteRole] = useState<UserRole>("employee");
  const [targetUserToDeactivate, setTargetUserToDeactivate] = useState<OrganizationUser | null>(
    null
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole = roleFilter === "All" || u.role === roleFilter;
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [users, search, roleFilter]);

  const handleInviteSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!inviteEmail.trim() || !inviteName.trim()) {
      toast.error("Please provide both name and corporate email");
      return;
    }

    const invited: OrganizationUser = {
      id: `usr-${Date.now()}`,
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      department: inviteDept,
      status: "Invited",
      lastActive: "Pending invite",
    };

    setUsers((prev) => [invited, ...prev]);
    setInviteOpen(false);
    setInviteEmail("");
    setInviteName("");
    toast.success("Organisational invitation prepared", {
      description: `${invited.email} invited as ${invited.role}.`,
    });
  };

  const handleDeactivate = () => {
    if (!targetUserToDeactivate) {
      return;
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === targetUserToDeactivate.id ? { ...u, status: "Deactivated" } : u))
    );
    toast.warning(`${targetUserToDeactivate.name} deactivated`);
    setTargetUserToDeactivate(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Administrator Portal"
        title="Users & Roles"
        description="Manage organisational accounts, invite users, and assign security roles without accessing passwords."
        actions={
          <Button type="button" onClick={() => setInviteOpen(true)}>
            <Plus className="size-4" />
            <span>Invite User</span>
          </Button>
        }
      />

      <IllustrativeBanner message="Administrators assign roles via organisational invitations. Password hashes and auth tokens remain strictly managed by Supabase Auth." />

      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search directory by name, email, or department..."
              className="pl-8"
            />
          </div>
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as "All" | UserRole)}
            className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm"
          >
            <option value="All">Role: All</option>
            <option value="employee">Employee</option>
            <option value="support">IT Support</option>
            <option value="admin">Administrator</option>
          </select>
        </CardHeader>

        <CardContent>
          {filtered.length === 0 ? (
            <EmptyState
              title="No matching directory accounts"
              description="Clear search or role filters to view all users."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs uppercase text-muted-foreground">
                    <th className="py-2.5 pr-4 font-medium">Name</th>
                    <th className="py-2.5 pr-4 font-medium">Email</th>
                    <th className="py-2.5 pr-4 font-medium">Department</th>
                    <th className="py-2.5 pr-4 font-medium">Assigned Role</th>
                    <th className="py-2.5 pr-4 font-medium">Status</th>
                    <th className="py-2.5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filtered.map((user) => (
                    <tr key={user.id} className="hover:bg-muted/40">
                      <td className="py-3 pr-4 font-medium">{user.name}</td>
                      <td className="py-3 pr-4 text-xs text-muted-foreground">{user.email}</td>
                      <td className="py-3 pr-4 text-xs">{user.department}</td>
                      <td className="py-3 pr-4">
                        <RoleBadge role={user.role} />
                      </td>
                      <td className="py-3 pr-4">
                        <Badge
                          variant={
                            user.status === "Active"
                              ? "secondary"
                              : user.status === "Invited"
                                ? "outline"
                                : "destructive"
                          }
                        >
                          {user.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-right">
                        {user.status !== "Deactivated" ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            onClick={() => setTargetUserToDeactivate(user)}
                          >
                            <ShieldOff className="size-3" />
                            <span>Deactivate</span>
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">Inactive</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Organisational User</DialogTitle>
            <DialogDescription>
              Assign an initial role and department. The user will activate their account via
              /accept-invitation.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleInviteSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="invite-name">Full Name</Label>
              <Input
                id="invite-name"
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                placeholder="Jordan Patel"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-email">Work Email</Label>
              <Input
                id="invite-email"
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="jordan.patel@company.com"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="invite-role">Role</Label>
                <select
                  id="invite-role"
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as UserRole)}
                  className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
                >
                  <option value="employee">Employee</option>
                  <option value="support">IT Support Engineer</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="invite-dept">Department</Label>
                <Input
                  id="invite-dept"
                  value={inviteDept}
                  onChange={(e) => setInviteDept(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send Invitation</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(targetUserToDeactivate)}
        onOpenChange={(open) => {
          if (!open) setTargetUserToDeactivate(null);
        }}
        title={`Deactivate ${targetUserToDeactivate?.name ?? "user"}?`}
        description="Deactivated accounts lose workspace access until reactivated by an Administrator."
        confirmLabel="Deactivate Account"
        destructive
        onConfirm={handleDeactivate}
      />
    </div>
  );
}
