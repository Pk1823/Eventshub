import type {
  ChecklistItem,
  DashboardStats,
  Deadline,
  Event,
  Integration,
  Notification,
  PortfolioItem,
  Team,
  TeamMember,
  TeamTask,
  UserEvent,
} from "@/types";

const now = new Date();

function daysFromNow(days: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

function daysAgo(days: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export const mockEvents: Event[] = [
  {
    id: "evt-1",
    title: "AI Innovation Challenge 2026",
    description:
      "Build cutting-edge AI solutions for real-world problems. 48-hour global hackathon with mentorship from industry leaders.",
    platform: "devpost",
    type: "hackathon",
    domain: "ai-ml",
    startDate: daysFromNow(14),
    endDate: daysFromNow(16),
    registrationDeadline: daysFromNow(10),
    prizePool: "$50,000",
    teamSize: { min: 2, max: 4 },
    url: "https://devpost.com",
    tags: ["AI", "Machine Learning", "NLP"],
  },
  {
    id: "evt-2",
    title: "Web3 Builders Hackathon",
    description:
      "Create decentralized applications on Ethereum and Polygon. Smart contract templates provided.",
    platform: "hackerearth",
    type: "hackathon",
    domain: "blockchain",
    startDate: daysFromNow(7),
    endDate: daysFromNow(9),
    registrationDeadline: daysFromNow(5),
    prizePool: "$25,000",
    teamSize: { min: 1, max: 5 },
    url: "https://hackerearth.com",
    tags: ["Web3", "DeFi", "Smart Contracts"],
  },
  {
    id: "evt-3",
    title: "Smart India Hackathon - Software Edition",
    description:
      "National-level hackathon solving problems for government ministries and industries.",
    platform: "unstop",
    type: "hackathon",
    domain: "open-innovation",
    startDate: daysFromNow(30),
    endDate: daysFromNow(32),
    registrationDeadline: daysFromNow(20),
    prizePool: "₹1,00,000",
    teamSize: { min: 4, max: 6 },
    url: "https://unstop.com",
    tags: ["Government", "Innovation", "Social Impact"],
  },
  {
    id: "evt-4",
    title: "Code Sprint Championship",
    description:
      "Competitive programming contest with algorithmic challenges and live leaderboard.",
    platform: "hackerearth",
    type: "coding-contest",
    domain: "web-dev",
    startDate: daysFromNow(3),
    endDate: daysFromNow(3),
    registrationDeadline: daysFromNow(2),
    prizePool: "$10,000",
    teamSize: { min: 1, max: 1 },
    url: "https://hackerearth.com",
    tags: ["Algorithms", "DSA", "Competitive"],
  },
  {
    id: "evt-5",
    title: "IoT for Smart Cities Ideathon",
    description:
      "Design IoT solutions for urban infrastructure, traffic management, and sustainability.",
    platform: "mlh",
    type: "ideathon",
    domain: "iot",
    startDate: daysFromNow(21),
    endDate: daysFromNow(23),
    registrationDeadline: daysFromNow(18),
    teamSize: { min: 2, max: 4 },
    url: "https://mlh.io",
    tags: ["IoT", "Smart Cities", "Hardware"],
  },
  {
    id: "evt-6",
    title: "CyberShield Security Challenge",
    description:
      "Capture-the-flag style cybersecurity hackathon with red team vs blue team scenarios.",
    platform: "devpost",
    type: "hackathon",
    domain: "cybersecurity",
    startDate: daysFromNow(12),
    endDate: daysFromNow(14),
    registrationDeadline: daysFromNow(8),
    prizePool: "$15,000",
    teamSize: { min: 2, max: 3 },
    url: "https://devpost.com",
    tags: ["Security", "CTF", "Penetration Testing"],
  },
];

const defaultStages = (
  current: UserEvent["currentStage"],
): UserEvent["stages"] => {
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
  const order: UserEvent["currentStage"][] = [
    "registration",
    "team",
    "idea",
    "ppt",
    "prototype",
    "final",
    "results",
    "certificate",
  ];
  const idx = order.indexOf(current);
  order.slice(0, idx).forEach((s) => {
    stages[s] = { completed: true, completedAt: daysAgo(30 - order.indexOf(s)) };
  });
  return stages;
};

export const mockUserEvents: UserEvent[] = [
  {
    id: "ue-1",
    eventId: "evt-1",
    event: mockEvents[0],
    joinedAt: daysAgo(5),
    currentStage: "idea",
    stages: defaultStages("idea"),
    teamId: "team-1",
  },
  {
    id: "ue-2",
    eventId: "evt-2",
    event: mockEvents[1],
    joinedAt: daysAgo(2),
    currentStage: "team",
    stages: defaultStages("team"),
    teamId: "team-1",
  },
  {
    id: "ue-3",
    eventId: "evt-4",
    event: mockEvents[3],
    joinedAt: daysAgo(10),
    currentStage: "final",
    stages: defaultStages("final"),
  },
];

export const mockNotifications: Notification[] = [
  {
    id: "notif-1",
    type: "deadline",
    title: "Registration closing soon",
    message:
      "AI Innovation Challenge registration closes in 3 days. Complete your team setup.",
    createdAt: daysAgo(0),
    read: false,
    eventId: "evt-1",
  },
  {
    id: "notif-2",
    type: "reminder",
    title: "PPT submission due tomorrow",
    message: "Upload your pitch deck for AI Innovation Challenge before 11:59 PM.",
    createdAt: daysAgo(0),
    read: false,
    eventId: "evt-1",
  },
  {
    id: "notif-3",
    type: "team",
    title: "New task assigned",
    message: "Alex assigned you 'Build API endpoints' in Web3 Builders team.",
    createdAt: daysAgo(1),
    read: true,
    eventId: "evt-2",
  },
  {
    id: "notif-4",
    type: "update",
    title: "Event schedule updated",
    message: "Code Sprint Championship start time moved to 10:00 AM IST.",
    createdAt: daysAgo(1),
    read: true,
    eventId: "evt-4",
  },
  {
    id: "notif-5",
    type: "achievement",
    title: "Milestone reached!",
    message: "You've completed 5 hackathons. Keep building!",
    createdAt: daysAgo(3),
    read: true,
  },
];

export const mockStats: DashboardStats = {
  activeEvents: 3,
  upcomingDeadlines: 4,
  completedEvents: 5,
  teamMembers: 4,
  unreadNotifications: 2,
};

export const mockDeadlines: Deadline[] = [
  {
    id: "dl-1",
    eventId: "evt-1",
    eventTitle: "AI Innovation Challenge 2026",
    label: "Idea submission",
    dueDate: daysFromNow(2),
    stage: "idea",
  },
  {
    id: "dl-2",
    eventId: "evt-2",
    eventTitle: "Web3 Builders Hackathon",
    label: "Registration deadline",
    dueDate: daysFromNow(5),
    stage: "registration",
  },
  {
    id: "dl-3",
    eventId: "evt-4",
    eventTitle: "Code Sprint Championship",
    label: "Final submission",
    dueDate: daysFromNow(1),
    stage: "final",
  },
  {
    id: "dl-4",
    eventId: "evt-1",
    eventTitle: "AI Innovation Challenge 2026",
    label: "PPT / Pitch deck",
    dueDate: daysFromNow(4),
    stage: "ppt",
  },
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: "mem-1",
    name: "You",
    email: "you@eventshub.ai",
    role: "Team Lead",
  },
  {
    id: "mem-2",
    name: "Alex Chen",
    email: "alex@example.com",
    role: "Backend Developer",
  },
  {
    id: "mem-3",
    name: "Priya Sharma",
    email: "priya@example.com",
    role: "UI/UX Designer",
  },
  {
    id: "mem-4",
    name: "Jordan Lee",
    email: "jordan@example.com",
    role: "ML Engineer",
  },
];

export const mockTasks: TeamTask[] = [
  {
    id: "task-1",
    title: "Finalize project idea",
    description: "Document problem statement and proposed solution",
    assigneeId: "mem-1",
    status: "done",
    dueDate: daysFromNow(-1),
    eventId: "evt-1",
  },
  {
    id: "task-2",
    title: "Build API endpoints",
    description: "REST API for core features",
    assigneeId: "mem-2",
    status: "in-progress",
    dueDate: daysFromNow(2),
    eventId: "evt-2",
  },
  {
    id: "task-3",
    title: "Design pitch deck",
    assigneeId: "mem-3",
    status: "todo",
    dueDate: daysFromNow(3),
    eventId: "evt-1",
  },
  {
    id: "task-4",
    title: "Train ML model",
    assigneeId: "mem-4",
    status: "in-progress",
    dueDate: daysFromNow(4),
    eventId: "evt-1",
  },
];

export const mockChecklist: ChecklistItem[] = [
  { id: "cl-1", label: "Register on Devpost", completed: true, eventId: "evt-1" },
  { id: "cl-2", label: "Join Discord server", completed: true, eventId: "evt-1" },
  { id: "cl-3", label: "Submit team details", completed: true, eventId: "evt-1" },
  { id: "cl-4", label: "Upload idea document", completed: false, eventId: "evt-1" },
  { id: "cl-5", label: "Create GitHub repository", completed: false, eventId: "evt-1" },
  { id: "cl-6", label: "Record demo video", completed: false, eventId: "evt-1" },
];

export const mockTeam: Team = {
  id: "team-1",
  name: "Neural Nexus",
  eventId: "evt-1",
  eventTitle: "AI Innovation Challenge 2026",
  members: mockTeamMembers,
  tasks: mockTasks,
  checklist: mockChecklist,
};

export const mockPortfolio: PortfolioItem[] = [
  {
    id: "port-1",
    eventTitle: "HealthTech AI Hackathon",
    platform: "devpost",
    domain: "ai-ml",
    result: "1st Place",
    projectTitle: "MediScan AI",
    techStack: ["Python", "TensorFlow", "React", "FastAPI"],
    completedAt: daysAgo(60),
  },
  {
    id: "port-2",
    eventTitle: "FinTech Innovation Sprint",
    platform: "hackerearth",
    domain: "web-dev",
    result: "Top 10",
    projectTitle: "PayFlow",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    completedAt: daysAgo(90),
  },
  {
    id: "port-3",
    eventTitle: "Green Energy Ideathon",
    platform: "unstop",
    domain: "open-innovation",
    result: "Finalist",
    projectTitle: "SolarGrid Optimizer",
    techStack: ["Python", "IoT", "MQTT", "Grafana"],
    completedAt: daysAgo(120),
    certificateUrl: "#",
  },
  {
    id: "port-4",
    eventTitle: "Code Wars 2025",
    platform: "hackerearth",
    domain: "web-dev",
    result: "3rd Place",
    projectTitle: "AlgoMaster",
    techStack: ["C++", "Algorithms"],
    completedAt: daysAgo(150),
  },
  {
    id: "port-5",
    eventTitle: "Blockchain Bootcamp Hack",
    platform: "mlh",
    domain: "blockchain",
    result: "Participant",
    projectTitle: "ChainVote",
    techStack: ["Solidity", "Hardhat", "React"],
    completedAt: daysAgo(180),
    certificateUrl: "#",
  },
];

export const mockIntegrations: Integration[] = [
  {
    id: "gmail",
    name: "Gmail",
    description: "Sync event emails and registration confirmations automatically.",
    connected: true,
    connectedAt: daysAgo(14),
  },
  {
    id: "calendar",
    name: "Google Calendar",
    description: "Add deadlines and event schedules to your calendar.",
    connected: false,
  },
  {
    id: "discord",
    name: "Discord",
    description: "Get team notifications and event updates in your server.",
    connected: false,
  },
];
