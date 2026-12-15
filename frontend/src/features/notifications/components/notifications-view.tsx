"use client";

import { Bell, CheckCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DEMO_NOTIFICATIONS } from "@/mocks/resolveai-data";
import { cn } from "@/lib/utils";
import type { UserRole, WorkspaceNotification } from "@/types/domain";

interface NotificationsViewProps {
  portalRole: UserRole;
  portalLabel: string;
}

export function NotificationsView({ portalRole, portalLabel }: NotificationsViewProps) {
  const [items, setItems] = useState<WorkspaceNotification[]>(() =>
    DEMO_NOTIFICATIONS.filter((item) => item.portal === portalRole)
  );

  const unreadCount = items.filter((item) => !item.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, read: true })));
    toast.success("All notifications marked as read");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge={portalLabel}
        title="Notifications"
        description="Internal assignment updates, resolution confirmations, and system alerts."
        actions={
          unreadCount > 0 ? (
            <Button type="button" variant="outline" size="sm" onClick={markAllRead}>
              <CheckCheck className="size-4" />
              <span>Mark all read</span>
            </Button>
          ) : null
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="No notifications are pending for this portal."
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card
              key={item.id}
              className={cn(!item.read && "border-indigo-500/30 bg-indigo-500/5")}
            >
              <CardContent className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{item.title}</p>
                    {!item.read ? <Badge>Unread</Badge> : null}
                  </div>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                  <p className="text-[11px] text-muted-foreground">{item.timestamp}</p>
                </div>
                <Link
                  href={item.href}
                  className={buttonVariants({ variant: "outline", size: "xs" })}
                >
                  Open
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
