import type { ReactNode } from "react";
import { PortalShell } from "@/components/layout/portal-shell";

export default function EmployeeLayout({ children }: { children: ReactNode }) {
  return <PortalShell portalKey="employee">{children}</PortalShell>;
}
