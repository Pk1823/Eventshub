import { formatDistanceToNow } from "date-fns";
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  Trophy,
  Users,
} from "lucide-react";
import type { Notification, NotificationType } from "@/types";
import { cn } from "@/lib/utils";

const typeConfig: Record<
  NotificationType,
  { icon: typeof Bell; color: string; bg: string }
> = {
  deadline: {
    icon: Clock,
    color: "text-warning",
    bg: "bg-warning-muted",
  },
  reminder: {
    icon: AlertCircle,
    color: "text-accent",
    bg: "bg-accent-muted",
  },
  update: {
    icon: Bell,
    color: "text-purple",
    bg: "bg-purple-muted",
  },
  achievement: {
    icon: Trophy,
    color: "text-success",
    bg: "bg-success-muted",
  },
  team: {
    icon: Users,
    color: "text-accent-hover",
    bg: "bg-accent-muted",
  },
};

interface NotificationItemProps {
  notification: Notification;
  compact?: boolean;
}

export function NotificationItem({
  notification,
  compact = false,
}: NotificationItemProps) {
  const config = typeConfig[notification.type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex gap-3 rounded-xl border border-border bg-card transition-colors",
        compact ? "p-3" : "p-4",
        !notification.read && "border-accent/30 bg-accent-muted/20",
      )}
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
          config.bg,
        )}
      >
        <Icon className={cn("h-4 w-4", config.color)} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              "text-sm font-medium",
              !notification.read && "text-foreground",
            )}
          >
            {notification.title}
          </p>
          {!notification.read && (
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
          )}
        </div>
        {!compact && (
          <p className="mt-1 text-sm text-muted-foreground">
            {notification.message}
          </p>
        )}
        <p className="mt-1.5 text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(notification.createdAt), {
            addSuffix: true,
          })}
        </p>
      </div>
      {notification.read && !compact && (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-muted-foreground/50" />
      )}
    </div>
  );
}
