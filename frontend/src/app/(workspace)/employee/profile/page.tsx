import { FeaturePlaceholder } from "@/components/shared/feature-placeholder";

export default function EmployeeProfilePage() {
  return (
    <FeaturePlaceholder
      portalLabel="Employee Portal"
      title="Employee Profile"
      description="Manage personal contact details, department metadata, and ticket notification preferences."
      plannedCapabilities={[
        "Authenticated user identity synced via Supabase Auth",
        "Email and in-app ticket status notification toggles",
        "Assigned hardware and workspace context overview",
        "Session management and sign-out controls",
      ]}
    />
  );
}
