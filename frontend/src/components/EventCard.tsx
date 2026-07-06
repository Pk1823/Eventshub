import { format, isValid } from "date-fns";
import {
  Calendar,
  ExternalLink,
  Eye,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { Event } from "@/types";
import { cn, formatDomain, formatEventType, formatPlatform } from "@/lib/utils";

interface EventCardProps {
  event: Event;
  showJoin?: boolean;
  isTracked?: boolean;
  onTrack?: (eventId: string) => void;
  tracking?: boolean;
  className?: string;
}

const platformColors: Record<string, string> = {
  devpost: "bg-blue-500/15 text-blue-400",
  devfolio: "bg-violet-500/15 text-violet-400",
  hackerearth: "bg-green-500/15 text-green-400",
  unstop: "bg-orange-500/15 text-orange-400",
  hack2skill: "bg-cyan-500/15 text-cyan-400",
  kaggle: "bg-sky-500/15 text-sky-400",
  mlh: "bg-pink-500/15 text-pink-400",
  other: "bg-zinc-500/15 text-zinc-400",
};

function safeFormat(dateStr: string, fmt: string): string {
  const d = new Date(dateStr);
  return isValid(d) ? format(d, fmt) : "TBD";
}

export function EventCard({
  event,
  showJoin = true,
  isTracked = false,
  onTrack,
  tracking = false,
  className,
}: EventCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-xl border border-border bg-card p-5 card-hover",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium",
            platformColors[event.platform] ?? platformColors.other,
          )}
        >
          {formatPlatform(event.platform)}
        </span>
        <span className="rounded-full bg-purple-muted px-2.5 py-0.5 text-xs font-medium text-purple">
          {formatEventType(event.type)}
        </span>
        <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-medium text-accent-hover">
          {formatDomain(event.domain)}
        </span>
        {isTracked && (
          <span className="rounded-full bg-success-muted px-2.5 py-0.5 text-xs font-medium text-success">
            Tracking
          </span>
        )}
      </div>

      <Link href={`/dashboard/events/${event.id}`}>
        <h3 className="mt-3 text-lg font-semibold leading-snug hover:text-accent">
          {event.title}
        </h3>
      </Link>
      <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
        {event.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {safeFormat(event.startDate, "MMM d")} –{" "}
          {safeFormat(event.endDate, "MMM d, yyyy")}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5" />
          {event.teamSize.min}–{event.teamSize.max} members
        </span>
        {event.prizePool && (
          <span className="flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5" />
            {event.prizePool}
          </span>
        )}
      </div>

      {event.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {event.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-border-subtle px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
        {showJoin && onTrack && (
          <button
            type="button"
            onClick={() => onTrack(event.id)}
            disabled={tracking || isTracked}
            className={cn(
              "flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-opacity disabled:opacity-50",
              isTracked
                ? "border border-border bg-background"
                : "gradient-bg text-white hover:opacity-90",
            )}
          >
            {isTracked ? "Tracked" : tracking ? "Tracking..." : "Track Event"}
          </button>
        )}
        <Link
          href={`/dashboard/events/${event.id}`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-sidebar-hover"
        >
          <Eye className="h-4 w-4" />
          View Details
        </Link>
        <a
          href={event.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-sidebar-hover"
          title="Register on platform"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export function EventCardCompact({ event }: { event: Event }) {
  const className =
    "flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-accent/50";

  return (
    <Link href={`/dashboard/events/${event.id}`} className={className}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-muted text-accent">
        <Calendar className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{event.title}</p>
        <p className="text-xs text-muted-foreground">
          {formatPlatform(event.platform)} ·{" "}
          {safeFormat(event.registrationDeadline, "MMM d")}
        </p>
      </div>
    </Link>
  );
}
