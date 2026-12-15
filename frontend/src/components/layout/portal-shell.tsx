"use client";

import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Building2,
  History,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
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
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ThemeControls } from "@/components/layout/theme-controls";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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

interface PortalShellProps {
  portalKey: PortalKey;
  children: ReactNode;
}

export function PortalShell({ portalKey, children }: PortalShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const portal = PORTAL_CONFIGS[portalKey];

  const unreadCount = DEMO_NOTIFICATIONS.filter(
    (item) => item.portal === portalKey && !item.read
  ).length;

  const renderNavLinks = (collapsed: boolean, onNavigate?: () => void) => (
    <nav aria-label={`${portal.label} navigation`} className="space-y-1">
      {portal.navItems.map((item) => {
        const Icon = NAV_ICONS[item.icon];
        const active = isNavItemActive(pathname, item.href, portal.basePath);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            title={collapsed ? item.title : undefined}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              collapsed && "justify-center px-2",
              active
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-4 shrink-0" />
            {!collapsed ? <span className="truncate">{item.title}</span> : null}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="hidden lg:inline-flex"
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setSidebarCollapsed((prev) => !prev)}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="size-4" />
              ) : (
                <PanelLeftClose className="size-4" />
              )}
            </Button>

            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="size-4" />
              </span>
              <span>ResolveAI</span>
            </Link>

            <Badge variant="secondary" className="hidden sm:inline-flex">
              {portal.shortLabel}
            </Badge>
          </div>

          <nav
            aria-label="Portal switcher"
            className="hidden items-center gap-1 rounded-lg border bg-muted/40 p-1 md:flex"
          >
            {PORTAL_LIST.map((entry) => {
              const isCurrentPortal = entry.key === portalKey;
              return (
                <Link
                  key={entry.key}
                  href={entry.basePath}
                  className={cn(
                    "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                    isCurrentPortal
                      ? "bg-background text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {entry.shortLabel}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={`${portal.basePath}/notifications`}
              aria-label="Notifications"
              className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }), "relative")}
            >
              <Bell className="size-4" />
              {unreadCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                  {unreadCount}
                </span>
              ) : null}
            </Link>

            <ThemeControls />

            <Link
              href="/login"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
              title="Switch demo role or preview authentication"
            >
              <LogOut className="size-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Link>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t bg-background px-4 py-3 lg:hidden">
            <div className="mb-3 flex flex-wrap gap-1.5">
              {PORTAL_LIST.map((entry) => (
                <Link
                  key={entry.key}
                  href={entry.basePath}
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonVariants({
                    variant: entry.key === portalKey ? "default" : "outline",
                    size: "xs",
                  })}
                >
                  {entry.shortLabel}
                </Link>
              ))}
            </div>
            <Separator className="mb-3" />
            {renderNavLinks(false, () => setMobileMenuOpen(false))}
          </div>
        ) : null}
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-4 py-6 sm:px-6">
        <aside
          className={cn(
            "hidden shrink-0 transition-all duration-200 lg:block",
            sidebarCollapsed ? "w-16" : "w-64"
          )}
        >
          <div className="sticky top-20 flex flex-col gap-3 rounded-xl border bg-card p-3">
            {!sidebarCollapsed ? (
              <div className="space-y-0.5 px-1 pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Workspace
                </p>
                <p className="text-sm font-semibold">{portal.label}</p>
                <p className="text-xs text-muted-foreground">{portal.description}</p>
              </div>
            ) : null}

            <Separator />
            {renderNavLinks(sidebarCollapsed)}
            <Separator />

            {!sidebarCollapsed ? (
              <div className="flex items-center justify-between gap-2 rounded-lg bg-muted/40 px-2.5 py-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium">{portal.userPreviewName}</p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {portal.userPreviewRole}
                  </p>
                </div>
                <Badge variant="outline" className="shrink-0 text-[10px]">
                  Demo
                </Badge>
              </div>
            ) : null}
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
