import type { ReactNode } from "react";
import { PortalShell } from "@/components/layout/portal-shell";

export default function SupportLayout({ children }: { children: ReactNode }) {
  return <PortalShell portalKey="support">{children}</PortalShell>;
}
