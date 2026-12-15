"use client";

import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Building2,
  ChevronDown,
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
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
      {portal.navItems.map((item) => {
        const Icon = NAV_ICONS[item.icon];
        const active = isNavItemActive(pathname, item.href, portal.basePath);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span className="truncate">{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground lg:flex-row">
      {/* Clean, focused Left Sidebar */}
      <aside className="hidden justify-between border-r border-border bg-surface-lowest lg:flex lg:w-60 lg:shrink-0 lg:flex-col">
        <div className="flex flex-col gap-6 p-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Zap className="size-4" />
            </span>
            <div className="leading-tight">
              <span className="block font-heading text-base font-semibold tracking-tight">
                ResolveAI
              </span>
              <span className="block text-[11px] text-muted-foreground">{portal.label}</span>
            </div>
          </Link>

          {renderNavLinks()}
        </div>

        {/* User Profile Footer */}
        <div className="border-t border-border p-4">
          <Link
            href={`${portal.basePath}/profile`}
            className="flex items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {PORTAL_AVATAR_INITIALS[portalKey]}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{portal.userPreviewName}</p>
              <p className="truncate text-[11px] text-muted-foreground">{portal.userPreviewRole}</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-surface-lowest/95 px-4 py-2.5 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-surface-lowest text-foreground lg:hidden"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <span className="font-heading text-sm font-semibold lg:hidden">ResolveAI</span>

            {/* Unobtrusive role switcher dropdown for previewing portals */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label="Switch portal view"
                    className="gap-1.5 text-xs"
                  />
                }
              >
                <span>View: {portal.shortLabel}</span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-44">
                {PORTAL_LIST.map((entry) => (
                  <DropdownMenuItem key={entry.key} render={<Link href={entry.basePath} />}>
                    <span>{entry.label}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`${portal.basePath}/notifications`}
              aria-label="Notifications"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-sm" }),
                "relative rounded-lg"
              )}
            >
              <Bell className="size-4" />
              {unreadCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                  {unreadCount}
                </span>
              ) : null}
            </Link>
            <ThemeControls />
            <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              <LogOut className="size-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </Link>
          </div>
        </header>

        {mobileMenuOpen ? (
          <div className="border-b border-border bg-surface-lowest px-4 py-3 lg:hidden">
            {renderNavLinks(() => setMobileMenuOpen(false))}
          </div>
        ) : null}

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
