"use client";

import { format, formatDistanceToNow } from "date-fns";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Loader2,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { InteractiveProgressTracker } from "@/components/InteractiveProgressTracker";
import {
  daysUntil,
  getEventById,
  getEventStatus,
  getParticipantsCount,
  getUserEvents,
  trackEvent,
  untrackEvent,
} from "@/lib/api";
import {
  cn,
  formatDomain,
  formatEventType,
  formatPlatform,
} from "@/lib/utils";
import type { Event, UserEvent } from "@/types";

const statusStyles = {
  open: "bg-success-muted text-success",
  "closing-soon": "bg-warning-muted text-warning",
  ended: "bg-zinc-500/15 text-zinc-400",
};

const statusLabels = {
  open: "Open",
  "closing-soon": "Closing Soon",
  ended: "Ended",
};

export function EventDetailClient() {
  const params = useParams();
  const eventId = params.id as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [userEvent, setUserEvent] = useState<UserEvent | null>(null);
  const [participantsCount, setParticipantsCount] = useState<number | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [tracking, setTracking] = useState(false);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [evt, userEvents, count] = await Promise.all([
        getEventById(eventId),
        getUserEvents(),
        getParticipantsCount(eventId),
      ]);

      if (!evt) {
        setError("Event not found");
        return;
      }

      setEvent(evt);
      setParticipantsCount(count);
      const tracked = userEvents.find((ue) => ue.eventId === eventId) ?? null;
      setUserEvent(tracked);
    } catch {
      setError("Failed to load event");
    } finally {
      setLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleTrackToggle() {
    setTracking(true);
    try {
      if (userEvent) {
        await untrackEvent(userEvent.id);
        setUserEvent(null);
      } else {
        const tracked = await trackEvent(eventId);
        setUserEvent(tracked);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setTracking(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="rounded-xl border border-border bg-card p-12 text-center">
        <p className="text-muted-foreground">{error || "Event not found"}</p>
        <Link
          href="/dashboard/discover"
          className="mt-4 inline-block text-sm text-accent hover:text-accent-hover"
        >
          ← Back to Discover
        </Link>
      </div>
    );
  }

  const status = getEventStatus(event);
  const daysLeft = daysUntil(event.registrationDeadline);

  return (
    <>
      <Link
        href="/dashboard/discover"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Discover
      </Link>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {event.imageUrl && (
          <div className="relative h-48 w-full overflow-hidden bg-background sm:h-56">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={event.imageUrl}
              alt=""
              className="h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-xs font-medium text-blue-400">
              {formatPlatform(event.platform)}
            </span>
            <span className="rounded-full bg-purple-muted px-2.5 py-0.5 text-xs font-medium text-purple">
              {formatEventType(event.type)}
            </span>
            <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-medium text-accent-hover">
              {formatDomain(event.domain)}
            </span>
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-xs font-medium",
                statusStyles[status],
              )}
            >
              {statusLabels[status]}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{event.title}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {event.description}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-border-subtle bg-background p-4">
              <p className="text-xs text-muted-foreground">Event Dates</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                <Calendar className="h-4 w-4 text-accent" />
                {format(new Date(event.startDate), "MMM d")} –{" "}
                {format(new Date(event.endDate), "MMM d, yyyy")}
              </p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-background p-4">
              <p className="text-xs text-muted-foreground">Registration Deadline</p>
              <p className="mt-1 text-sm font-medium">
                {format(new Date(event.registrationDeadline), "MMM d, yyyy")}
              </p>
              {status !== "ended" && daysLeft >= 0 && (
                <p
                  className={cn(
                    "mt-0.5 text-xs",
                    daysLeft <= 7 ? "text-warning" : "text-muted-foreground",
                  )}
                >
                  {daysLeft === 0
                    ? "Closes today"
                    : `${daysLeft} day${daysLeft !== 1 ? "s" : ""} left`}
                </p>
              )}
            </div>
            <div className="rounded-lg border border-border-subtle bg-background p-4">
              <p className="text-xs text-muted-foreground">Team Size</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                <Users className="h-4 w-4 text-accent" />
                {event.teamSize.min}–{event.teamSize.max} members
              </p>
            </div>
            {participantsCount !== null && (
              <div className="rounded-lg border border-border-subtle bg-background p-4">
                <p className="text-xs text-muted-foreground">Participants</p>
                <p className="mt-1 text-sm font-medium">
                  {participantsCount.toLocaleString()} registered
                </p>
              </div>
            )}
          </div>

          {event.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-border-subtle px-2.5 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleTrackToggle}
              disabled={tracking || status === "ended"}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-opacity disabled:opacity-50",
                userEvent
                  ? "border border-border hover:bg-sidebar-hover"
                  : "gradient-bg text-white hover:opacity-90",
              )}
            >
              {tracking && <Loader2 className="h-4 w-4 animate-spin" />}
              {userEvent ? "Untrack Event" : "Track Event"}
            </button>
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-sidebar-hover"
            >
              <ExternalLink className="h-4 w-4" />
              Register on Platform
            </a>
          </div>
        </div>
      </div>

      {userEvent && (
        <section className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Your Progress</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Click stages to mark complete or incomplete. Last updated{" "}
            {formatDistanceToNow(new Date(userEvent.joinedAt), {
              addSuffix: true,
            })}
          </p>
          <div className="mt-6">
            <InteractiveProgressTracker
              userEvent={userEvent}
              onUpdate={setUserEvent}
            />
          </div>
        </section>
      )}
    </>
  );
}
