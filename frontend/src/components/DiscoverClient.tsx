"use client";

import { useMemo, useState, useEffect } from "react";
import { Search } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { Header } from "@/components/Header";
import { getUserEvents, trackEvent } from "@/lib/api";
import type { Event, EventDomain, EventPlatform, EventType } from "@/types";
import { formatDomain, formatEventType, formatPlatform } from "@/lib/utils";

interface DiscoverClientProps {
  events: Event[];
}

const platforms: { value: EventPlatform | "all"; label: string }[] = [
  { value: "all", label: "All Platforms" },
  { value: "devpost", label: "Devpost" },
  { value: "devfolio", label: "Devfolio" },
  { value: "unstop", label: "Unstop" },
  { value: "hack2skill", label: "Hack2Skill" },
  { value: "kaggle", label: "Kaggle" },
  { value: "hackerearth", label: "HackerEarth" },
  { value: "mlh", label: "MLH" },
];

const types: { value: EventType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "hackathon", label: "Hackathon" },
  { value: "ideathon", label: "Ideathon" },
  { value: "coding-contest", label: "Coding Contest" },
  { value: "workshop", label: "Workshop" },
];

const domains: { value: EventDomain | "all"; label: string }[] = [
  { value: "all", label: "All Domains" },
  { value: "ai-ml", label: "AI / ML" },
  { value: "web-dev", label: "Web Dev" },
  { value: "blockchain", label: "Blockchain" },
  { value: "iot", label: "IoT" },
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "open-innovation", label: "Open Innovation" },
];

export function DiscoverClient({ events }: DiscoverClientProps) {
  const [platform, setPlatform] = useState<EventPlatform | "all">("all");
  const [type, setType] = useState<EventType | "all">("all");
  const [domain, setDomain] = useState<EventDomain | "all">("all");
  const [search, setSearch] = useState("");
  const [trackedIds, setTrackedIds] = useState<Set<string>>(new Set());
  const [trackingId, setTrackingId] = useState<string | null>(null);

  useEffect(() => {
    getUserEvents().then((ues) => {
      setTrackedIds(new Set(ues.map((ue) => ue.eventId)));
    });
  }, []);

  async function handleTrack(eventId: string) {
    setTrackingId(eventId);
    try {
      await trackEvent(eventId);
      setTrackedIds((prev) => new Set([...prev, eventId]));
    } finally {
      setTrackingId(null);
    }
  }

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (platform !== "all" && e.platform !== platform) return false;
      if (type !== "all" && e.type !== type) return false;
      if (domain !== "all" && e.domain !== domain) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [events, platform, type, domain, search]);

  return (
    <>
      <Header
        title="Discover Events"
        description="Find hackathons and tech events matched to your interests."
      />

      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:border-accent"
          />
        </div>
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value as EventPlatform | "all")}
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
        >
          {platforms.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as EventType | "all")}
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
        >
          {types.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value as EventDomain | "all")}
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
        >
          {domains.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      {(platform !== "all" || type !== "all" || domain !== "all") && (
        <div className="mb-4 flex flex-wrap gap-2">
          {platform !== "all" && (
            <span className="rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
              {formatPlatform(platform)}
            </span>
          )}
          {type !== "all" && (
            <span className="rounded-full bg-purple-muted px-3 py-1 text-xs font-medium text-purple">
              {formatEventType(type)}
            </span>
          )}
          {domain !== "all" && (
            <span className="rounded-full bg-success-muted px-3 py-1 text-xs font-medium text-success">
              {formatDomain(domain)}
            </span>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">No events match your filters.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isTracked={trackedIds.has(event.id)}
              onTrack={handleTrack}
              tracking={trackingId === event.id}
            />
          ))}
        </div>
      )}
    </>
  );
}
