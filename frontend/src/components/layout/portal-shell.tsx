"use client";

import {
  BarChart3,
  BookOpen,
  Bot,
  History,
  Inbox,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Sliders,
  Sparkles,
  Ticket,
  User,
  UserCheck,
  Users,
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
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<NavItem["icon"], typeof LayoutDashboard> = {
  "layout-dashboard": LayoutDashboard,
  bot: Bot,
  ticket: Ticket,
  "book-open": BookOpen,
  user: User,
  inbox: Inbox,
  "user-check": UserCheck,
  history: History,
  users: Users,
  "bar-chart": BarChart3,
  sliders: Sliders,
  "shield-check": ShieldCheck,
};

interface PortalShellProps {
  portalKey: PortalKey;
  children: ReactNode;
}

export function PortalShell({ portalKey, children }: PortalShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const portal = PORTAL_CONFIGS[portalKey];

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label={`${portal.label} navigation`} className="space-y-1">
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
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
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
            className="hidden md:flex items-center gap-1 rounded-lg border bg-muted/40 p-1"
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
            <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              Login Preview
            </Link>
            <ThemeControls />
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
            {renderNavLinks(() => setMobileMenuOpen(false))}
          </div>
        ) : null}
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-20 space-y-4 rounded-xl border bg-card p-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Workspace
              </p>
              <p className="text-sm font-semibold">{portal.label}</p>
              <p className="text-xs text-muted-foreground">{portal.description}</p>
            </div>
            <Separator />
            {renderNavLinks()}
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
