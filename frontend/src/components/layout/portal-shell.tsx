"use client";

import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Building2,
  ChevronsUpDown,
  History,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Sliders,
  Sparkles,
  Ticket,
  User,
  UserCheck,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ThemeControls } from "@/components/layout/theme-controls";
import { buttonVariants } from "@/components/ui/button";
import {
  isNavItemActive,
  PORTAL_CONFIGS,
  PORTAL_LIST,
  type NavItem,
  type PortalKey,
} from "@/config/navigation";
import { DEMO_NOTIFICATIONS } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<NavItem["icon"], typeof LayoutDashboard> = {
  "layout-dashboard": LayoutDashboard,
  bot: Bot,
  ticket: Ticket,
  "book-open": BookOpen,
  bell: Bell,
  user: User,
  inbox: Inbox,
  "user-check": UserCheck,
  history: History,
  users: Users,
  building: Building2,
  layers: Layers,
  "bar-chart": BarChart3,
  sliders: Sliders,
  workflow: Workflow,
  sparkles: Sparkles,
  "shield-check": ShieldCheck,
  settings: Settings,
};

const PORTAL_AVATAR_INITIALS: Record<PortalKey, string> = {
  employee: "AR",
  support: "PN",
  admin: "ER",
};

const PORTAL_SECTION_LABEL: Record<PortalKey, string> = {
  employee: "Workspace",
  support: "Support Ops",
  admin: "Governance",
};

interface PortalShellProps {
  portalKey: PortalKey;
  children: ReactNode;
}

export function PortalShell({ portalKey, children }: PortalShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const portal = PORTAL_CONFIGS[portalKey];

  const unreadCount = DEMO_NOTIFICATIONS.filter(
    (item) => item.portal === portalKey && !item.read
  ).length;

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label={`${portal.label} navigation`} className="flex flex-col gap-1">
      <span className="mb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {PORTAL_SECTION_LABEL[portalKey]}
      </span>
      {portal.navItems.map((item) => {
        const Icon = NAV_ICONS[item.icon];
        const active = isNavItemActive(pathname, item.href, portal.basePath);
        const isAssistantLink = item.href.endsWith("/assistant");
        const isNotificationsLink = item.href.endsWith("/notifications");

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center justify-between rounded-sm px-2.5 py-2 text-[13px] font-semibold transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-surface-low hover:text-foreground"
            )}
          >
            <span className="flex items-center gap-2.5 truncate">
              <Icon className="size-[18px] shrink-0" />
              <span className="truncate">{item.title}</span>
            </span>
            {isAssistantLink ? (
              <span className="size-2 shrink-0 rounded-full bg-coral" aria-hidden="true" />
            ) : null}
            {isNotificationsLink && unreadCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-surface-container px-1 font-mono text-[11px] text-foreground tabular-nums">
                {unreadCount}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground lg:flex-row">
      {/* Persistent Left Sidebar matching Stitch Portal Shell */}
      <aside className="hidden justify-between border-r border-border bg-surface-lowest lg:flex lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex flex-col gap-6 p-6">
          {/* Brand Mark */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <Zap className="size-[18px]" />
              </span>
              <span className="font-heading text-base font-semibold tracking-tight">ResolveAI</span>
            </Link>
            <span className="rounded-sm border border-border bg-surface-low px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              v1.0
            </span>
          </div>

          {/* 3-Portal Switcher */}
          <div className="flex flex-col gap-1.5">
            <span className="px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Portal
            </span>
            <nav
              aria-label="Portal switcher"
              className="grid grid-cols-3 gap-1 rounded-sm border border-border bg-surface-low p-1"
            >
              {PORTAL_LIST.map((entry) => {
                const isCurrentPortal = entry.key === portalKey;
                const shortName = entry.key === "support" ? "Support" : entry.shortLabel;
                return (
                  <Link
                    key={entry.key}
                    href={entry.basePath}
                    className={cn(
                      "rounded-sm px-1.5 py-1 text-center text-[11px] font-semibold transition-colors",
                      isCurrentPortal
                        ? "border border-border bg-surface-lowest text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {shortName}
                  </Link>
                );
              })}
            </nav>
          </div>

          {renderNavLinks()}
        </div>

        {/* User Identity Footer */}
        <div className="border-t border-border bg-surface-low p-4">
          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                portalKey === "support"
                  ? "bg-coral text-coral-foreground"
                  : "bg-primary text-primary-foreground"
              )}
            >
              {PORTAL_AVATAR_INITIALS[portalKey]}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold">{portal.userPreviewName}</p>
              <p className="truncate text-xs text-muted-foreground">{portal.userPreviewRole}</p>
            </div>
            <Link
              href="/login"
              title="Sign Out / Switch Role"
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronsUpDown className="size-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Workspace Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-border bg-surface-lowest px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex size-9 items-center justify-center rounded-sm border border-border bg-surface-lowest text-foreground lg:hidden"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <div className="flex items-center gap-2.5">
              <span className="font-heading text-sm font-semibold lg:hidden">ResolveAI</span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-low px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>
                  {portalKey === "employee"
                    ? "AI Agent ready"
                    : portalKey === "support"
                      ? "SLA Healthy"
                      : "Gemini 2.5 Flash"}
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`${portal.basePath}/notifications`}
              aria-label="Notifications"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-sm" }),
                "relative rounded-sm"
              )}
            >
              <Bell className="size-4" />
              {unreadCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-coral text-[10px] font-semibold text-coral-foreground">
                  {unreadCount}
                </span>
              ) : null}
            </Link>
            <ThemeControls />
            <Link
              href="/login"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "rounded-sm",
              })}
            >
              <LogOut className="size-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen ? (
          <div className="border-b border-border bg-surface-lowest px-4 py-4 lg:hidden">
            <div className="mb-3 grid grid-cols-3 gap-1 rounded-sm border border-border bg-surface-low p-1">
              {PORTAL_LIST.map((entry) => (
                <Link
                  key={entry.key}
                  href={entry.basePath}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-sm py-1 text-center text-xs font-semibold",
                    entry.key === portalKey
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {entry.key === "support" ? "Support" : entry.shortLabel}
                </Link>
              ))}
            </div>
            {renderNavLinks(() => setMobileMenuOpen(false))}
          </div>
        ) : null}

        <main className="mx-auto w-full max-w-[1280px] flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
