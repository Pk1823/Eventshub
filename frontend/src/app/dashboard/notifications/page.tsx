"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { NotificationItem } from "@/components/NotificationItem";
import { getNotifications } from "@/lib/api";
import type { Notification } from "@/types";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNotifications().then(setNotifications).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  const unread = notifications.filter((n) => !n.read);
  const read = notifications.filter((n) => n.read);

  return (
    <>
      <Header
        title="Notifications"
        description="Smart reminders and updates for your events."
        action={
          unread.length > 0 ? (
            <span className="rounded-full bg-accent-muted px-3 py-1 text-sm font-medium text-accent">
              {unread.length} unread
            </span>
          ) : undefined
        }
      />

      {unread.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Unread
          </h2>
          <div className="space-y-3">
            {unread.map((n) => (
              <NotificationItem key={n.id} notification={n} />
            ))}
          </div>
        </section>
      )}

      {read.length > 0 && (
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Earlier
          </h2>
          <div className="space-y-3">
            {read.map((n) => (
              <NotificationItem key={n.id} notification={n} />
            ))}
          </div>
        </section>
      )}

      {notifications.length === 0 && (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">No notifications yet.</p>
        </div>
      )}
    </>
  );
}
