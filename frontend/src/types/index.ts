export type EventPlatform =
  | "devpost"
  | "devfolio"
  | "hackerearth"
  | "unstop"
  | "hack2skill"
  | "kaggle"
  | "mlh"
  | "other";

export type EventType =
  | "hackathon"
  | "ideathon"
  | "coding-contest"
  | "workshop"
  | "conference";

export type EventDomain =
  | "ai-ml"
  | "web-dev"
  | "blockchain"
  | "iot"
  | "cybersecurity"
  | "open-innovation";

export type LifecycleStage =
  | "registration"
  | "team"
  | "idea"
  | "ppt"
  | "prototype"
  | "final"
  | "results"
  | "certificate";

export type NotificationType =
  | "deadline"
  | "reminder"
  | "update"
  | "achievement"
  | "team";

export type TaskStatus = "todo" | "in-progress" | "done";

export type IntegrationProvider = "gmail" | "calendar" | "discord";

export interface Event {
  id: string;
  title: string;
  description: string;
  platform: EventPlatform;
  type: EventType;
  domain: EventDomain;
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  prizePool?: string;
  teamSize: { min: number; max: number };
  url: string;
  tags: string[];
  imageUrl?: string;
}

export interface UserEvent {
  id: string;
  eventId: string;
  event: Event;
  joinedAt: string;
  currentStage: LifecycleStage;
  stages: Record<LifecycleStage, { completed: boolean; completedAt?: string }>;
  teamId?: string;
  notes?: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  eventId?: string;
  actionUrl?: string;
}

export interface DashboardStats {
  activeEvents: number;
  upcomingDeadlines: number;
  completedEvents: number;
  teamMembers: number;
  unreadNotifications: number;
}

export interface TrackedPlatform {
  platform: string;
  eventCount: number;
  activeCount: number;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface TeamTask {
  id: string;
  title: string;
  description?: string;
  assigneeId?: string;
  status: TaskStatus;
  dueDate?: string;
  eventId?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  eventId?: string;
}

export interface Team {
  id: string;
  name: string;
  eventId: string;
  eventTitle: string;
  members: TeamMember[];
  tasks: TeamTask[];
  checklist: ChecklistItem[];
}

export interface PortfolioItem {
  id: string;
  eventTitle: string;
  platform: EventPlatform;
  domain: EventDomain;
  result?: string;
  certificateUrl?: string;
  projectTitle?: string;
  techStack: string[];
  completedAt: string;
}

export interface Integration {
  id: IntegrationProvider;
  name: string;
  description: string;
  connected: boolean;
  connectedAt?: string;
}

export interface Deadline {
  id: string;
  eventId: string;
  eventTitle: string;
  label: string;
  dueDate: string;
  stage?: LifecycleStage;
  urgent?: boolean;
}
