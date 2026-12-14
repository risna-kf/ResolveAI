export type PortalKey = "employee" | "support" | "admin";

export interface NavItem {
  title: string;
  href: string;
  description: string;
  icon:
    | "layout-dashboard"
    | "bot"
    | "ticket"
    | "book-open"
    | "user"
    | "inbox"
    | "user-check"
    | "history"
    | "users"
    | "bar-chart"
    | "sliders"
    | "shield-check";
}

export interface PortalConfig {
  key: PortalKey;
  label: string;
  shortLabel: string;
  basePath: string;
  description: string;
  navItems: NavItem[];
}

export const PORTAL_CONFIGS: Record<PortalKey, PortalConfig> = {
  employee: {
    key: "employee",
    label: "Employee Portal",
    shortLabel: "Employee",
    basePath: "/employee",
    description: "AI self-service, support requests, and knowledge search.",
    navItems: [
      {
        title: "Dashboard",
        href: "/employee",
        description: "Personal ticket overview and quick actions",
        icon: "layout-dashboard",
      },
      {
        title: "AI Assistant",
        href: "/employee/assistant",
        description: "Chat with the ResolveAI troubleshooting assistant",
        icon: "bot",
      },
      {
        title: "My Tickets",
        href: "/employee/tickets",
        description: "Track and submit IT support tickets",
        icon: "ticket",
      },
      {
        title: "Knowledge Search",
        href: "/employee/knowledge",
        description: "Search internal IT runbooks and FAQs",
        icon: "book-open",
      },
      {
        title: "Profile",
        href: "/employee/profile",
        description: "Account and notification preferences",
        icon: "user",
      },
    ],
  },
  support: {
    key: "support",
    label: "IT Support Portal",
    shortLabel: "IT Support",
    basePath: "/support",
    description: "Triage incoming tickets, manage queues, and review resolutions.",
    navItems: [
      {
        title: "Dashboard",
        href: "/support",
        description: "Queue metrics and SLA health",
        icon: "layout-dashboard",
      },
      {
        title: "Ticket Queue",
        href: "/support/tickets",
        description: "Unassigned and incoming support requests",
        icon: "inbox",
      },
      {
        title: "Assigned Tickets",
        href: "/support/assigned",
        description: "Active tickets assigned to you",
        icon: "user-check",
      },
      {
        title: "Resolution History",
        href: "/support/history",
        description: "Previously closed incidents and outcomes",
        icon: "history",
      },
      {
        title: "Profile",
        href: "/support/profile",
        description: "Engineer schedule and escalation settings",
        icon: "user",
      },
    ],
  },
  admin: {
    key: "admin",
    label: "Administrator Portal",
    shortLabel: "Admin",
    basePath: "/admin",
    description: "Manage users, knowledge sources, analytics, AI rules, and audit logs.",
    navItems: [
      {
        title: "Dashboard",
        href: "/admin",
        description: "Platform-wide operational overview",
        icon: "layout-dashboard",
      },
      {
        title: "User Management",
        href: "/admin/users",
        description: "Roles, access control, and team directories",
        icon: "users",
      },
      {
        title: "Knowledge Base",
        href: "/admin/knowledge",
        description: "Manage indexed articles and RAG documents",
        icon: "book-open",
      },
      {
        title: "Analytics",
        href: "/admin/analytics",
        description: "Resolution rates, deflection, and SLA trends",
        icon: "bar-chart",
      },
      {
        title: "AI Settings",
        href: "/admin/ai-settings",
        description: "Model routing, confidence thresholds, and prompts",
        icon: "sliders",
      },
      {
        title: "Audit Logs",
        href: "/admin/audit-logs",
        description: "Security and administrative activity trail",
        icon: "shield-check",
      },
    ],
  },
};

export const PORTAL_LIST: PortalConfig[] = [
  PORTAL_CONFIGS.employee,
  PORTAL_CONFIGS.support,
  PORTAL_CONFIGS.admin,
];

export function isNavItemActive(pathname: string, href: string, basePath: string): boolean {
  if (href === basePath) {
    return pathname === basePath;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
