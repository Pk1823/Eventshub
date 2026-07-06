"use client";

import { format } from "date-fns";
import { Calendar, ChevronRight, Compass } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { InteractiveProgressTracker } from "@/components/InteractiveProgressTracker";
import { getUserEvents } from "@/lib/api";
import { formatPlatform } from "@/lib/utils";
import type { UserEvent } from "@/types";

export function MyEventsClient() {
  const [userEvents, setUserEvents] = useState<UserEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserEvents().then(setUserEvents).finally(() => setLoading(false));
  }, []);

  function handleUpdate(updated: UserEvent) {
    setUserEvents((prev) =>
      prev.map((ue) => (ue.id === updated.id ? updated : ue)),
    );
  }

  const trackedPlatforms = useMemo(() => {
    const counts = new Map<string, number>();
    for (const ue of userEvents) {
      const key = ue.event.platform;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([platform, count]) => ({ platform, count }))
      .sort((a, b) => b.count - a.count);
  }, [userEvents]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <Header
        title="My Events"
        description="Track your progress through each event lifecycle."
        action={
          <Link
            href="/dashboard/discover"
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-card"
          >
            Add Event
          </Link>
        }
      />

      {userEvents.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <Compass className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-4 text-lg font-semibold">No tracked events yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Discover events to track and manage your hackathon journey.
          </p>
          <Link
            href="/dashboard/discover"
            className="mt-6 inline-flex rounded-lg gradient-bg px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Discover Events
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {trackedPlatforms.length > 0 && (
            <section className="rounded-xl border border-border bg-card p-5">
              <h2 className="text-sm font-medium text-muted-foreground">
                Platforms you&apos;re tracking
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {trackedPlatforms.map(({ platform, count }) => (
                  <span
                    key={platform}
                    className="rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent-hover"
                  >
                    {formatPlatform(platform)} ({count})
                  </span>
                ))}
              </div>
            </section>
          )}

          {userEvents.map((ue) => (
            <article
              key={ue.id}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="border-b border-border p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-medium text-accent">
                        {formatPlatform(ue.event.platform)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Joined {format(new Date(ue.joinedAt), "MMM d, yyyy")}
                      </span>
                    </div>
                    <Link
                      href={`/dashboard/events/${ue.event.id}`}
                      className="mt-2 block text-xl font-semibold hover:text-accent"
                    >
                      {ue.event.title}
                    </Link>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {format(new Date(ue.event.startDate), "MMM d")} –{" "}
                      {format(new Date(ue.event.endDate), "MMM d, yyyy")}
                    </p>
                  </div>
                </div>
              </div>
              <details className="group">
                <summary className="flex cursor-pointer items-center justify-between px-6 py-4 text-sm font-medium text-accent hover:text-accent-hover">
                  View full lifecycle
                  <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
                </summary>
                <div className="border-t border-border px-6 py-6">
                  <InteractiveProgressTracker
                    userEvent={ue}
                    onUpdate={handleUpdate}
                  />
                </div>
              </details>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
