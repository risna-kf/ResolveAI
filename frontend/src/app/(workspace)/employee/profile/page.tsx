import { ProfileView } from "@/features/users/components/profile-view";

export default function EmployeeProfilePage() {
  return (
    <ProfileView
      portalRole="employee"
      name="Alex Rivera"
      email="alex.rivera@resolveai.demo"
      department="Product Design"
    />
  );
}
