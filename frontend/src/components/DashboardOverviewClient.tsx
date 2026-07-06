"use client";

import { format, formatDistanceToNow } from "date-fns";
import {
  ArrowRight,
  Bell,
  Calendar,
  Clock,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { NotificationItem } from "@/components/NotificationItem";
import { StatCard } from "@/components/StatCard";
import {
  getDashboardSummary,
  getNotifications,
} from "@/lib/api";
import { formatPlatform } from "@/lib/utils";
import type { DashboardStats, Deadline, Notification, TrackedPlatform } from "@/types";

export function DashboardOverviewClient() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [platforms, setPlatforms] = useState<TrackedPlatform[]>([]);
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [summary, notifs] = await Promise.all([
          getDashboardSummary(),
          getNotifications(),
        ]);
        setStats(summary);
        setPlatforms(summary.platforms ?? []);
        const now = Date.now();
        setDeadlines(
          summary.deadlines.map((d) => ({
            ...d,
            urgent: new Date(d.dueDate).getTime() - now < 2 * 24 * 60 * 60 * 1000,
          })),
        );
        setNotifications(notifs);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  const recentNotifications = notifications.slice(0, 4);

  return (
    <>
      <Header
        title="Dashboard"
        description="Welcome back! Here's your event participation overview."
        action={
          <Link
            href="/dashboard/discover"
            className="inline-flex items-center gap-2 rounded-lg gradient-bg px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Discover Events
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Events"
          value={stats.activeEvents}
          icon={<Calendar className="h-5 w-5" />}
        />
        <StatCard
          title="Upcoming Deadlines"
          value={stats.upcomingDeadlines}
          icon={<Clock className="h-5 w-5" />}
        />
        <StatCard
          title="Completed Events"
          value={stats.completedEvents}
          icon={<Trophy className="h-5 w-5" />}
        />
        <StatCard
          title="Team Members"
          value={stats.teamMembers}
          icon={<Users className="h-5 w-5" />}
        />
      </div>

      {platforms.length > 0 && (
        <section className="mt-8 rounded-xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Platforms</h2>
            <Link
              href="/dashboard/my-events"
              className="text-sm text-accent hover:text-accent-hover"
            >
              View tracked events
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {platforms.map((entry) => (
              <div
                key={entry.platform}
                className="rounded-lg border border-border-subtle bg-background px-4 py-3"
              >
                <p className="text-sm font-medium">
                  {formatPlatform(entry.platform)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {entry.eventCount} event{entry.eventCount !== 1 ? "s" : ""}
                  {entry.activeCount > 0
                    ? ` · ${entry.activeCount} active`
                    : ""}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Upcoming Deadlines</h2>
            <Link
              href="/dashboard/my-events"
              className="text-sm text-accent hover:text-accent-hover"
            >
              View all
            </Link>
          </div>
          {deadlines.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No upcoming deadlines. Track events to see deadlines here.
            </p>
          ) : (
            <ul className="space-y-3">
              {deadlines.map((deadline) => {
                const due = new Date(deadline.dueDate);
                return (
                  <li key={deadline.id}>
                    <Link
                      href={`/dashboard/events/${deadline.eventId}`}
                      className="flex items-start gap-3 rounded-lg border border-border-subtle bg-background p-3 transition-colors hover:border-accent/50"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          deadline.urgent
                            ? "bg-warning-muted text-warning"
                            : "bg-accent-muted text-accent"
                        }`}
                      >
                        <Clock className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{deadline.label}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {deadline.eventTitle}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {format(due, "MMM d, yyyy")} ·{" "}
                          {formatDistanceToNow(due, { addSuffix: true })}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold">Recent Notifications</h2>
              {stats.unreadNotifications > 0 && (
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-white">
                  {stats.unreadNotifications}
                </span>
              )}
            </div>
            <Link
              href="/dashboard/notifications"
              className="flex items-center gap-1 text-sm text-accent hover:text-accent-hover"
            >
              <Bell className="h-3.5 w-3.5" />
              View all
            </Link>
          </div>
          {recentNotifications.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No notifications yet.
            </p>
          ) : (
            <div className="space-y-3">
              {recentNotifications.map((n) => (
                <NotificationItem key={n.id} notification={n} compact />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
