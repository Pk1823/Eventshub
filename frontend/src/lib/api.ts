import type {
  DashboardStats,
  Deadline,
  Event,
  Integration,
  LifecycleStage,
  Notification,
  PortfolioItem,
  Team,
  TrackedPlatform,
  UserEvent,
} from "@/types";
import {
  mockDeadlines,
  mockEvents,
  mockIntegrations,
  mockNotifications,
  mockPortfolio,
  mockStats,
  mockTeam,
  mockUserEvents,
} from "./mock-data";

const CONFIGURED_API_URL = process.env.NEXT_PUBLIC_API_URL?.trim();
const API_BASE = CONFIGURED_API_URL || "http://localhost:5000/api";
const LOCAL_USER_EVENTS_KEY = "eventshub_local_user_events";

function shouldTryBackend(): boolean {
  if (CONFIGURED_API_URL) return true;
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    return host === "localhost" || host === "127.0.0.1";
  }
  return false;
}

let authToken: string | null = null;

const TOKEN_KEY = "eventshub_token";

export function setAuthToken(token: string | null) {
  authToken = token;
}

export function getAuthToken(): string | null {
  return authToken;
}

function resolveAuthToken(): string | null {
  if (authToken) return authToken;
  if (typeof window !== "undefined") {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
}

export interface AuthResponse {
  _id: string;
  name: string;
  email: string;
  skills: string[];
  interests: string[];
  avatar?: string;
  token: string;
}

export interface ApiError extends Error {
  status?: number;
}

function createApiError(message: string, status?: number): ApiError {
  const err = new Error(message) as ApiError;
  err.status = status;
  return err;
}

const BACKEND_TO_FRONTEND_STAGE: Record<string, LifecycleStage> = {
  registration: "registration",
  teamFormation: "team",
  ideaSubmission: "idea",
  pptUpload: "ppt",
  prototype: "prototype",
  finalSubmission: "final",
  results: "results",
  certificate: "certificate",
};

const FRONTEND_TO_BACKEND_STAGE: Record<LifecycleStage, string> = {
  registration: "registration",
  team: "teamFormation",
  idea: "ideaSubmission",
  ppt: "pptUpload",
  prototype: "prototype",
  final: "finalSubmission",
  results: "results",
  certificate: "certificate",
};

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string" && !(value instanceof Date)) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime());
}

function normalizeEvent(raw: Record<string, unknown>): Event | null {
  const id = String(raw.id ?? raw._id ?? "");
  const title = String(raw.title ?? "");
  if (!id || !title) return null;

  const startDate = raw.startDate;
  const endDate = raw.endDate;
  const registrationDeadline = raw.registrationDeadline;

  if (
    !isValidDate(startDate) ||
    !isValidDate(endDate) ||
    !isValidDate(registrationDeadline)
  ) {
    return null;
  }

  const platformRaw = String(raw.platform ?? "other").toLowerCase();
  const platformMap: Record<string, Event["platform"]> = {
    devpost: "devpost",
    devfolio: "devfolio",
    hackerearth: "hackerearth",
    unstop: "unstop",
    hack2skill: "hack2skill",
    kaggle: "kaggle",
    mlh: "mlh",
  };

  const typeRaw = String(raw.type ?? "hackathon").toLowerCase();
  const typeMap: Record<string, Event["type"]> = {
    hackathon: "hackathon",
    ideathon: "ideathon",
    competition: "coding-contest",
    "coding-contest": "coding-contest",
    workshop: "workshop",
    conference: "conference",
    bootcamp: "workshop",
  };

  const domainRaw = String(raw.domain ?? "open-innovation").toLowerCase();
  const domainMap: Record<string, Event["domain"]> = {
    "ai-ml": "ai-ml",
    "ai/ml": "ai-ml",
    "artificial intelligence": "ai-ml",
    "machine learning": "ai-ml",
    "web-dev": "web-dev",
    web3: "blockchain",
    blockchain: "blockchain",
    iot: "iot",
    cybersecurity: "cybersecurity",
    "open-innovation": "open-innovation",
    general: "open-innovation",
    "social impact": "open-innovation",
    sustainability: "open-innovation",
  };

  const teamSize = raw.teamSize as { min?: number; max?: number } | undefined;

  return {
    id,
    title,
    description: String(raw.description ?? ""),
    platform: platformMap[platformRaw] ?? "other",
    type: typeMap[typeRaw] ?? "hackathon",
    domain: domainMap[domainRaw] ?? "open-innovation",
    startDate: new Date(startDate).toISOString(),
    endDate: new Date(endDate).toISOString(),
    registrationDeadline: new Date(registrationDeadline).toISOString(),
    prizePool: raw.prizePool ? String(raw.prizePool) : undefined,
    teamSize: {
      min: teamSize?.min ?? 1,
      max: teamSize?.max ?? 4,
    },
    url: String(raw.url ?? "#"),
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [],
    imageUrl: raw.imageUrl ? String(raw.imageUrl) : undefined,
  };
}

function normalizeUserEvent(raw: Record<string, unknown>): UserEvent | null {
  const id = String(raw._id ?? raw.id ?? "");
  if (!id) return null;

  const eventRaw = raw.eventId ?? raw.event;
  const event =
    eventRaw && typeof eventRaw === "object"
      ? normalizeEvent(eventRaw as Record<string, unknown>)
      : null;

  if (!event) return null;

  const progress = (raw.progress ?? {}) as Record<
    string,
    { status?: string; date?: string }
  >;

  const stages: UserEvent["stages"] = {
    registration: { completed: false },
    team: { completed: false },
    idea: { completed: false },
    ppt: { completed: false },
    prototype: { completed: false },
    final: { completed: false },
    results: { completed: false },
    certificate: { completed: false },
  };

  let currentStage: LifecycleStage = "registration";

  for (const [backendKey, frontendKey] of Object.entries(
    BACKEND_TO_FRONTEND_STAGE,
  )) {
    const stageData = progress[backendKey];
    if (!stageData) continue;

    const completed =
      stageData.status === "completed" || stageData.status === "skipped";
    stages[frontendKey] = {
      completed,
      completedAt: stageData.date
        ? new Date(stageData.date).toISOString()
        : undefined,
    };

    if (stageData.status === "in_progress") {
      currentStage = frontendKey;
    }
  }

  const stageOrder: LifecycleStage[] = [
    "registration",
    "team",
    "idea",
    "ppt",
    "prototype",
    "final",
    "results",
    "certificate",
  ];

  if (currentStage === "registration" && !stages.registration.completed) {
    currentStage = "registration";
  } else {
    const firstIncomplete = stageOrder.find((s) => !stages[s].completed);
    if (firstIncomplete) currentStage = firstIncomplete;
  }

  return {
    id,
    eventId: event.id,
    event,
    joinedAt: String(raw.createdAt ?? raw.joinedAt ?? new Date().toISOString()),
    currentStage,
    stages,
  };
}

function normalizeNotification(raw: Record<string, unknown>): Notification {
  const eventIdRaw = raw.eventId;
  let eventId: string | undefined;
  if (eventIdRaw && typeof eventIdRaw === "object") {
    eventId = String((eventIdRaw as Record<string, unknown>)._id ?? "");
  } else if (eventIdRaw) {
    eventId = String(eventIdRaw);
  }

  return {
    id: String(raw._id ?? raw.id ?? ""),
    type: (raw.type as Notification["type"]) ?? "update",
    title: String(raw.title ?? ""),
    message: String(raw.message ?? ""),
    createdAt: String(raw.createdAt ?? new Date().toISOString()),
    read: Boolean(raw.read),
    eventId,
  };
}

function extractArray<T>(data: unknown): T[] | null {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.events)) return obj.events as T[];
    if (Array.isArray(obj.data)) return obj.data as T[];
  }
  return null;
}

async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {},
  requireAuth = false,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  const token = resolveAuthToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  } else if (requireAuth) {
    throw createApiError("Not authenticated", 401);
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw createApiError(
      (body as { message?: string }).message ?? `Request failed (${res.status})`,
      res.status,
    );
  }

  return res.json() as Promise<T>;
}

async function fetchApi<T>(endpoint: string, fallback: T): Promise<T> {
  try {
    const headers: Record<string, string> = {};
    const token = resolveAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers,
      cache: "no-store",
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

// --- Auth ---

export async function login(
  email: string,
  password: string,
): Promise<AuthResponse> {
  return fetchWithAuth<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  return fetchWithAuth<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, seedSample: true }),
  });
}

export async function getMe(): Promise<AuthResponse> {
  return fetchWithAuth<AuthResponse>("/auth/me", {}, true);
}

export function logout() {
  setAuthToken(null);
}

// --- Events ---

function filterMockEvents(filters?: {
  platform?: string;
  type?: string;
  domain?: string;
}): Event[] {
  return mockEvents.filter((e) => {
    if (filters?.platform && e.platform !== filters.platform) return false;
    if (filters?.type && e.type !== filters.type) return false;
    if (filters?.domain && e.domain !== filters.domain) return false;
    return true;
  });
}

export async function getEvents(filters?: {
  platform?: string;
  type?: string;
  domain?: string;
}): Promise<Event[]> {
  if (!shouldTryBackend()) {
    return filterMockEvents(filters);
  }

  const params = new URLSearchParams();
  if (filters?.platform) params.set("platform", filters.platform);
  if (filters?.type) params.set("type", filters.type);
  if (filters?.domain) params.set("domain", filters.domain);
  const query = params.toString() ? `?${params.toString()}` : "";

  try {
    const res = await fetch(`${API_BASE}/events${query}`, { cache: "no-store" });
    if (!res.ok) return filterMockEvents(filters);

    const data = await res.json();
    const rawEvents = extractArray<Record<string, unknown>>(data);
    if (!rawEvents?.length) return filterMockEvents(filters);

    const normalized = rawEvents
      .map(normalizeEvent)
      .filter((e): e is Event => e !== null);

    return normalized.length > 0 ? normalized : filterMockEvents(filters);
  } catch {
    return filterMockEvents(filters);
  }
}

export async function getEventById(id: string): Promise<Event | null> {
  if (!shouldTryBackend()) {
    return mockEvents.find((e) => e.id === id) ?? null;
  }
  try {
    const data = await fetchWithAuth<Record<string, unknown>>(`/events/${id}`);
    return normalizeEvent(data);
  } catch {
    return mockEvents.find((e) => e.id === id) ?? null;
  }
}

export async function getParticipantsCount(id: string): Promise<number> {
  if (!shouldTryBackend()) {
    return 250;
  }
  try {
    const data = await fetchWithAuth<{ count: number }>(
      `/events/${id}/participants-count`,
    );
    return data.count;
  } catch {
    return 250;
  }
}

// --- Local User Events Fallback (when no remote backend is configured) ---

const STAGE_ORDER: LifecycleStage[] = [
  "registration",
  "team",
  "idea",
  "ppt",
  "prototype",
  "final",
  "results",
  "certificate",
];

function readLocalUserEvents(): UserEvent[] {
  if (typeof window === "undefined") return mockUserEvents;
  const raw = localStorage.getItem(LOCAL_USER_EVENTS_KEY);
  if (!raw) {
    localStorage.setItem(LOCAL_USER_EVENTS_KEY, JSON.stringify(mockUserEvents));
    return mockUserEvents;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as UserEvent[]) : mockUserEvents;
  } catch {
    return mockUserEvents;
  }
}

function writeLocalUserEvents(events: UserEvent[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(LOCAL_USER_EVENTS_KEY, JSON.stringify(events));
  }
}

function buildLocalDashboardSummary(): DashboardSummary {
  const userEvents = readLocalUserEvents();
  const now = Date.now();
  const deadlines: Deadline[] = userEvents
    .map((ue) => ({
      id: `dl-${ue.id}`,
      eventId: ue.event.id,
      eventTitle: ue.event.title,
      label: "Registration / Submission Deadline",
      dueDate: ue.event.registrationDeadline,
      urgent:
        new Date(ue.event.registrationDeadline).getTime() - now <
        2 * 24 * 60 * 60 * 1000,
    }))
    .filter((d) => new Date(d.dueDate).getTime() >= now)
    .sort(
      (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
    );

  const platformMap = new Map<
    string,
    { platform: string; eventCount: number; activeCount: number }
  >();
  let completedEvents = 0;
  let activeEvents = 0;

  for (const ue of userEvents) {
    const isCompleted = ue.stages.certificate.completed;
    if (isCompleted) {
      completedEvents += 1;
    } else {
      activeEvents += 1;
    }
    const existing = platformMap.get(ue.event.platform) ?? {
      platform: ue.event.platform,
      eventCount: 0,
      activeCount: 0,
    };
    existing.eventCount += 1;
    if (!isCompleted) existing.activeCount += 1;
    platformMap.set(ue.event.platform, existing);
  }

  return {
    activeEvents,
    upcomingDeadlines: deadlines.length,
    completedEvents,
    teamMembers: mockTeam.members.length,
    unreadNotifications: mockNotifications.filter((n) => !n.read).length,
    deadlines,
    platforms: Array.from(platformMap.values()),
  };
}

// --- User Events ---

export async function getUserEvents(): Promise<UserEvent[]> {
  const token = resolveAuthToken();
  if (!token) return [];
  if (!shouldTryBackend()) return readLocalUserEvents();

  try {
    const data = await fetchWithAuth<unknown[]>("/user-events", {}, true);
    if (!Array.isArray(data)) return [];

    return data
      .map((item) => normalizeUserEvent(item as Record<string, unknown>))
      .filter((ue): ue is UserEvent => ue !== null);
  } catch {
    return readLocalUserEvents();
  }
}

export async function trackEvent(eventId: string): Promise<UserEvent> {
  const trackLocally = (): UserEvent => {
    const existing = readLocalUserEvents();
    const already = existing.find((ue) => ue.eventId === eventId);
    if (already) return already;

    const event = mockEvents.find((e) => e.id === eventId);
    if (!event) throw createApiError("Event not found", 404);

    const nowIso = new Date().toISOString();
    const created: UserEvent = {
      id: `ue-${Date.now()}`,
      eventId: event.id,
      event,
      joinedAt: nowIso,
      currentStage: "team",
      stages: {
        registration: { completed: true, completedAt: nowIso },
        team: { completed: false },
        idea: { completed: false },
        ppt: { completed: false },
        prototype: { completed: false },
        final: { completed: false },
        results: { completed: false },
        certificate: { completed: false },
      },
    };
    writeLocalUserEvents([created, ...existing]);
    return created;
  };

  if (!shouldTryBackend()) {
    return trackLocally();
  }

  try {
    const data = await fetchWithAuth<Record<string, unknown>>(
      "/user-events/track",
      { method: "POST", body: JSON.stringify({ eventId }) },
      true,
    );
    const normalized = normalizeUserEvent(data);
    if (!normalized) throw createApiError("Failed to track event");
    return normalized;
  } catch (err) {
    if (err instanceof TypeError) return trackLocally();
    throw err;
  }
}

export async function untrackEvent(userEventId: string): Promise<void> {
  const untrackLocally = () => {
    const filtered = readLocalUserEvents().filter((ue) => ue.id !== userEventId);
    writeLocalUserEvents(filtered);
  };

  if (!shouldTryBackend()) {
    untrackLocally();
    return;
  }

  try {
    await fetchWithAuth(`/user-events/${userEventId}`, { method: "DELETE" }, true);
  } catch (err) {
    if (err instanceof TypeError) {
      untrackLocally();
      return;
    }
    throw err;
  }
}

export async function updateStage(
  userEventId: string,
  stage: LifecycleStage,
  status: "pending" | "in_progress" | "completed" | "skipped" = "completed",
): Promise<UserEvent> {
  const updateLocally = (): UserEvent => {
    const events = readLocalUserEvents();
    const idx = events.findIndex((ue) => ue.id === userEventId);
    if (idx === -1) throw createApiError("Tracked event not found", 404);

    const target = events[idx];
    const completed = status === "completed" || status === "skipped";
    const nextStages: UserEvent["stages"] = {
      ...target.stages,
      [stage]: {
        completed,
        completedAt: completed ? new Date().toISOString() : undefined,
      },
    };
    const nextStage =
      STAGE_ORDER.find((s) => !nextStages[s].completed) ?? "certificate";
    const updated: UserEvent = {
      ...target,
      stages: nextStages,
      currentStage: nextStage,
    };
    const nextList = [...events];
    nextList[idx] = updated;
    writeLocalUserEvents(nextList);
    return updated;
  };

  if (!shouldTryBackend()) {
    return updateLocally();
  }

  try {
    const backendStage = FRONTEND_TO_BACKEND_STAGE[stage];
    const data = await fetchWithAuth<Record<string, unknown>>(
      `/user-events/${userEventId}/stage`,
      {
        method: "PATCH",
        body: JSON.stringify({ stage: backendStage, status }),
      },
      true,
    );
    const normalized = normalizeUserEvent(data);
    if (!normalized) throw createApiError("Failed to update stage");
    return normalized;
  } catch (err) {
    if (err instanceof TypeError) return updateLocally();
    throw err;
  }
}

// --- Dashboard ---

export interface DashboardSummary extends DashboardStats {
  deadlines: Deadline[];
  platforms: TrackedPlatform[];
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const token = resolveAuthToken();
  if (!token) {
    return { ...mockStats, deadlines: mockDeadlines, platforms: [] };
  }
  if (!shouldTryBackend()) {
    return buildLocalDashboardSummary();
  }

  try {
    const data = await fetchWithAuth<Record<string, unknown>>(
      "/dashboard/summary",
      {},
      true,
    );

    const deadlines = Array.isArray(data.deadlines)
      ? (data.deadlines as Record<string, unknown>[]).map((d) => ({
          id: String(d.id ?? ""),
          eventId: String(d.eventId ?? ""),
          eventTitle: String(d.eventTitle ?? ""),
          label: String(d.label ?? "Deadline"),
          dueDate: new Date(String(d.dueDate)).toISOString(),
        }))
      : [];

    const platforms = Array.isArray(data.platforms)
      ? (data.platforms as Record<string, unknown>[]).map((p) => ({
          platform: String(p.platform ?? ""),
          eventCount: Number(p.eventCount ?? 0),
          activeCount: Number(p.activeCount ?? 0),
        }))
      : [];

    return {
      activeEvents: Number(data.activeEvents ?? 0),
      upcomingDeadlines: Number(data.upcomingDeadlines ?? 0),
      completedEvents: Number(data.completedEvents ?? 0),
      teamMembers: Number(data.teamMembers ?? 0),
      unreadNotifications: Number(data.unreadNotifications ?? 0),
      deadlines,
      platforms,
    };
  } catch {
    return buildLocalDashboardSummary();
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const summary = await getDashboardSummary();
  const { deadlines: _, ...stats } = summary;
  return stats;
}

export async function getDeadlines(): Promise<Deadline[]> {
  const summary = await getDashboardSummary();
  const now = Date.now();
  return summary.deadlines.map((d) => ({
    ...d,
    urgent: new Date(d.dueDate).getTime() - now < 2 * 24 * 60 * 60 * 1000,
  }));
}

export async function getNotifications(): Promise<Notification[]> {
  const token = resolveAuthToken();
  if (!token || !shouldTryBackend()) return mockNotifications;

  try {
    const data = await fetchWithAuth<unknown[]>("/notifications", {}, true);
    if (!Array.isArray(data)) return mockNotifications;

    return data.map((n) =>
      normalizeNotification(n as Record<string, unknown>),
    );
  } catch {
    return mockNotifications;
  }
}

export async function getTeam(): Promise<Team> {
  if (!shouldTryBackend()) return mockTeam;
  const data = await fetchApi<unknown>("/teams", mockTeam);
  if (data && typeof data === "object" && "members" in data) {
    return data as Team;
  }
  const arr = extractArray<Team>(data);
  return arr?.[0] ?? mockTeam;
}

export async function getPortfolio(): Promise<PortfolioItem[]> {
  if (!shouldTryBackend()) return mockPortfolio;
  const data = await fetchApi<unknown>("/portfolio", mockPortfolio);
  const arr = extractArray<PortfolioItem>(data);
  return arr?.length ? arr : mockPortfolio;
}

const INTEGRATION_META: Record<
  Integration["id"],
  Pick<Integration, "name" | "description">
> = {
  gmail: {
    name: "Gmail",
    description: "Auto-detect hackathon registration emails and sync deadlines.",
  },
  calendar: {
    name: "Google Calendar",
    description: "Import event deadlines and milestones into your calendar.",
  },
  discord: {
    name: "Discord",
    description: "Receive team updates and deadline reminders in Discord.",
  },
};

function normalizeIntegrations(data: unknown): Integration[] {
  if (Array.isArray(data)) return data as Integration[];

  if (data && typeof data === "object") {
    return (Object.entries(data) as [Integration["id"], { connected?: boolean; lastSync?: string | null }][])
      .filter(([id]) => id in INTEGRATION_META)
      .map(([id, status]) => ({
        id,
        ...INTEGRATION_META[id],
        connected: Boolean(status.connected),
        connectedAt: status.lastSync ?? undefined,
      }));
  }

  return mockIntegrations;
}

export async function getIntegrations(): Promise<Integration[]> {
  const token = resolveAuthToken();
  if (!token || !shouldTryBackend()) return mockIntegrations;

  try {
    const data = await fetchWithAuth<unknown>("/integrations/status", {}, true);
    return normalizeIntegrations(data);
  } catch {
    return mockIntegrations;
  }
}

export async function connectIntegration(
  provider: string,
): Promise<{ success: boolean }> {
  try {
    const headers: Record<string, string> = {};
    const token = resolveAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${API_BASE}/integrations/${provider}/connect`, {
      method: "POST",
      headers,
    });
    if (!res.ok) return { success: false };
    return (await res.json()) as { success: boolean };
  } catch {
    return { success: false };
  }
}

export { mockEvents, mockUserEvents, mockNotifications, mockStats };

export function getEventStatus(event: Event): "open" | "closing-soon" | "ended" {
  const now = Date.now();
  const end = new Date(event.endDate).getTime();
  const regDeadline = new Date(event.registrationDeadline).getTime();

  if (end < now) return "ended";
  if (regDeadline - now < 7 * 24 * 60 * 60 * 1000) return "closing-soon";
  return "open";
}

export function daysUntil(dateStr: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}
