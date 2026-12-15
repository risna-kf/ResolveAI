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
    | "bell"
    | "user"
    | "inbox"
    | "user-check"
    | "history"
    | "users"
    | "building"
    | "layers"
    | "bar-chart"
    | "sliders"
    | "workflow"
    | "sparkles"
    | "shield-check"
    | "settings";
}

export interface PortalConfig {
  key: PortalKey;
  label: string;
  shortLabel: string;
  basePath: string;
  description: string;
  userPreviewName: string;
  userPreviewRole: string;
  navItems: NavItem[];
}

export const PORTAL_CONFIGS: Record<PortalKey, PortalConfig> = {
  employee: {
    key: "employee",
    label: "Employee Portal",
    shortLabel: "Employee",
    basePath: "/employee",
    description: "AI self-service, support requests, and authorised IT knowledge.",
    userPreviewName: "Alex Rivera",
    userPreviewRole: "Employee • Product Design",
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
        description: "Chat with ResolveAI troubleshooting assistant",
        icon: "bot",
      },
      {
        title: "My Tickets",
        href: "/employee/tickets",
        description: "Track and submit IT support tickets",
        icon: "ticket",
      },
      {
        title: "Knowledge Base",
        href: "/employee/knowledge",
        description: "Search internal IT runbooks and FAQs",
        icon: "book-open",
      },
      {
        title: "Notifications",
        href: "/employee/notifications",
        description: "Assignment and resolution alerts",
        icon: "bell",
      },
      {
        title: "My Profile",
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
    description: "Triage incoming tickets, manage queues, and resolve incidents.",
    userPreviewName: "Priya Nair",
    userPreviewRole: "IT Support Engineer",
    navItems: [
      {
        title: "Dashboard",
        href: "/support",
        description: "Workload metrics and priority queue",
        icon: "layout-dashboard",
      },
      {
        title: "Ticket Queue",
        href: "/support/tickets",
        description: "Permitted incoming support requests",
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
        description: "Previously completed incidents",
        icon: "history",
      },
      {
        title: "Knowledge Base",
        href: "/support/knowledge",
        description: "Approved troubleshooting documentation",
        icon: "book-open",
      },
      {
        title: "Notifications",
        href: "/support/notifications",
        description: "Assignment and escalation alerts",
        icon: "bell",
      },
      {
        title: "My Profile",
        href: "/support/profile",
        description: "Engineer details and preferences",
        icon: "user",
      },
    ],
  },
  admin: {
    key: "admin",
    label: "Administrator Portal",
    shortLabel: "Admin",
    basePath: "/admin",
    description: "Enterprise knowledge, permissions, AI reliability, and oversight.",
    userPreviewName: "Elena Rostova",
    userPreviewRole: "Administrator",
    navItems: [
      {
        title: "Dashboard",
        href: "/admin",
        description: "Organisation-wide operational overview",
        icon: "layout-dashboard",
      },
      {
        title: "Users & Roles",
        href: "/admin/users",
        description: "Manage organisational accounts",
        icon: "users",
      },
      {
        title: "Departments & Teams",
        href: "/admin/teams",
        description: "Manage support team structure",
        icon: "building",
      },
      {
        title: "All Tickets",
        href: "/admin/tickets",
        description: "Monitor support operations",
        icon: "layers",
      },
      {
        title: "Knowledge Base",
        href: "/admin/knowledge",
        description: "Manage enterprise RAG documents",
        icon: "book-open",
      },
      {
        title: "AI Configuration",
        href: "/admin/ai-settings",
        description: "Configure assistant behaviour",
        icon: "sliders",
      },
      {
        title: "Agent Workflows",
        href: "/admin/workflows",
        description: "Monitor LangGraph AI automation",
        icon: "workflow",
      },
      {
        title: "AI Evaluation",
        href: "/admin/evaluation",
        description: "Measure AI reliability and Recall@5",
        icon: "sparkles",
      },
      {
        title: "Analytics",
        href: "/admin/analytics",
        description: "Support and business insights",
        icon: "bar-chart",
      },
      {
        title: "Audit Logs",
        href: "/admin/audit-logs",
        description: "Track important system actions",
        icon: "shield-check",
      },
      {
        title: "Settings",
        href: "/admin/settings",
        description: "Organisation configuration",
        icon: "settings",
      },
      {
        title: "Notifications",
        href: "/admin/notifications",
        description: "System and indexing alerts",
        icon: "bell",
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
