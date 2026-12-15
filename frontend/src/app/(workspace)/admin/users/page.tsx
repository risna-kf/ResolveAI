"use client";

import { Plus, Search, ShieldOff } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { IllustrativeBanner } from "@/components/shared/illustrative-banner";
import { RoleBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  const [statusFilter, setStatusFilter] = useState<"All" | OrganizationUser["status"]>("All");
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
      const matchesStatus = statusFilter === "All" || u.status === statusFilter;
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q);
      return matchesRole && matchesStatus && matchesQuery;
    });
  }, [users, search, roleFilter, statusFilter]);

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
    <div className="flex flex-col gap-6">
      {/* Header matching Stitch zip8 */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-[28px] leading-[34px] font-semibold tracking-tight">
            Users &amp; Roles
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage enterprise invitations, departments, and role-based access control without
            accessing passwords.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-sm bg-coral px-3.5 py-2 text-[13px] font-semibold text-coral-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" />
          <span>Invite user</span>
        </button>
      </div>

      <IllustrativeBanner message="Administrators invite users and assign security roles. Passwords and auth tokens remain strictly managed by Supabase Auth." />

      {/* Search & Filter Bar matching Stitch zip8 */}
      <div className="flex flex-col items-stretch justify-between gap-3 rounded-md border border-border bg-surface-lowest p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search directory by name, email, or department..."
            className="w-full rounded-sm border border-border bg-surface-low py-2 pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as "All" | UserRole)}
            className="rounded-sm border border-border bg-surface-low px-3 py-2 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
          >
            <option value="All">All roles</option>
            <option value="employee">Employee</option>
            <option value="support">IT Support</option>
            <option value="admin">Administrator</option>
          </select>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "All" | OrganizationUser["status"])}
            className="rounded-sm border border-border bg-surface-low px-3 py-2 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
          >
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Invited">Invited</option>
            <option value="Deactivated">Deactivated</option>
          </select>
        </div>
      </div>

      {/* User Directory Table matching Stitch zip8 */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No matching directory accounts"
          description="Clear search or role filters to view all users."
        />
      ) : (
        <div className="w-full overflow-x-auto rounded-md border border-border bg-surface-lowest">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-surface-low text-xs font-medium text-muted-foreground">
                <th className="px-4 py-2.5">User</th>
                <th className="px-4 py-2.5">Department</th>
                <th className="px-4 py-2.5">Role</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filtered.map((user) => (
                <tr key={user.id} className="transition-colors hover:bg-surface-low">
                  <td className="px-4 py-3">
                    <p className="font-medium">{user.name}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{user.email}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{user.department}</td>
                  <td className="px-4 py-3">
                    <RoleBadge role={user.role} />
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={
                        user.status === "Active"
                          ? "border-transparent bg-[#0B3B24] text-[#86EFAC]"
                          : user.status === "Invited"
                            ? "border-transparent bg-[#422006] text-[#FDE68A]"
                            : "border-transparent bg-[#7F1D1D] text-[#FECACA]"
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {user.status === "Invited" ? (
                      <button
                        type="button"
                        onClick={() => toast.info(`Resent invitation to ${user.email} (preview)`)}
                        className="text-xs font-semibold text-coral hover:underline"
                      >
                        Resend
                      </button>
                    ) : user.status !== "Deactivated" ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        className="rounded-sm"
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
                  className="h-8 w-full rounded-sm border border-input bg-surface-low px-2.5 text-sm"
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
