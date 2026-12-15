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
    label: "Employee Helpdesk",
    shortLabel: "Employee",
    basePath: "/employee",
    description: "Get IT help, chat with ResolveAI, and track your tickets.",
    userPreviewName: "Alex Rivera",
    userPreviewRole: "Employee • Product Design",
    navItems: [
      {
        title: "Home",
        href: "/employee",
        description: "Quick IT help and your open requests",
        icon: "layout-dashboard",
      },
      {
        title: "AI Assistant",
        href: "/employee/assistant",
        description: "Step-by-step troubleshooting chat",
        icon: "bot",
      },
      {
        title: "My Tickets",
        href: "/employee/tickets",
        description: "Track and submit IT support tickets",
        icon: "ticket",
      },
      {
        title: "Help Guides",
        href: "/employee/knowledge",
        description: "Browse IT self-service guides",
        icon: "book-open",
      },
    ],
  },
  support: {
    key: "support",
    label: "IT Support Desk",
    shortLabel: "IT Support",
    basePath: "/support",
    description: "Triage incoming tickets, manage queues, and resolve incidents.",
    userPreviewName: "Priya Nair",
    userPreviewRole: "IT Support Engineer",
    navItems: [
      {
        title: "Dashboard",
        href: "/support",
        description: "Queue overview and AI reply assistant",
        icon: "layout-dashboard",
      },
      {
        title: "Ticket Queue",
        href: "/support/tickets",
        description: "Incoming support requests",
        icon: "inbox",
      },
      {
        title: "Assigned to Me",
        href: "/support/assigned",
        description: "Active tickets you own",
        icon: "user-check",
      },
      {
        title: "Resolved History",
        href: "/support/history",
        description: "Completed incidents",
        icon: "history",
      },
      {
        title: "Help Guides",
        href: "/support/knowledge",
        description: "Approved troubleshooting docs",
        icon: "book-open",
      },
    ],
  },
  admin: {
    key: "admin",
    label: "Admin Console",
    shortLabel: "Admin",
    basePath: "/admin",
    description: "Manage users, knowledge docs, AI behaviour, and audit logs.",
    userPreviewName: "Elena Rostova",
    userPreviewRole: "IT Administrator",
    navItems: [
      {
        title: "Overview",
        href: "/admin",
        description: "Metrics, analytics, and target gauges",
        icon: "layout-dashboard",
      },
      {
        title: "Users & Roles",
        href: "/admin/users",
        description: "Manage accounts and invitations",
        icon: "users",
      },
      {
        title: "All Tickets",
        href: "/admin/tickets",
        description: "Organisation-wide ticket monitor",
        icon: "layers",
      },
      {
        title: "Knowledge Base",
        href: "/admin/knowledge",
        description: "Upload and index IT documents",
        icon: "book-open",
      },
      {
        title: "AI & Workflows",
        href: "/admin/workflows",
        description: "LangGraph flow and AI settings",
        icon: "workflow",
      },
      {
        title: "AI Evaluation",
        href: "/admin/evaluation",
        description: "Retrieval and classification targets",
        icon: "sparkles",
      },
      {
        title: "Audit Logs",
        href: "/admin/audit-logs",
        description: "Security and system activity trail",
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
