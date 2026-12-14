import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function AdminUsersPage() {
  return (
    <FeaturePlaceholder
      portalLabel="Administrator Portal"
      title="User Management"
      description="Provision accounts, assign RBAC roles, and manage engineering team memberships."
      plannedCapabilities={[
        "Role assignment for Employee, IT Support Engineer, and Administrator",
        "Department mapping and account activation controls",
        "Invite workflows integrated with Supabase Auth",
        "Audit-logged permission changes",
      ]}
    />
  );
}
