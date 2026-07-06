import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPlatform(platform: string): string {
  const labels: Record<string, string> = {
    devpost: "Devpost",
    devfolio: "Devfolio",
    hackerearth: "HackerEarth",
    unstop: "Unstop",
    hack2skill: "Hack2Skill",
    kaggle: "Kaggle",
    mlh: "MLH",
    other: "Other",
  };
  return labels[platform.toLowerCase()] ?? platform;
}

export function formatEventType(type: string): string {
  const labels: Record<string, string> = {
    hackathon: "Hackathon",
    ideathon: "Ideathon",
    "coding-contest": "Coding Contest",
    workshop: "Workshop",
    conference: "Conference",
  };
  return labels[type] ?? type;
}

export function formatDomain(domain: string): string {
  const labels: Record<string, string> = {
    "ai-ml": "AI / ML",
    "web-dev": "Web Dev",
    blockchain: "Blockchain",
    iot: "IoT",
    cybersecurity: "Cybersecurity",
    "open-innovation": "Open Innovation",
  };
  return labels[domain] ?? domain;
}

export function formatStage(stage: string): string {
  const labels: Record<string, string> = {
    registration: "Registration",
    team: "Team Formation",
    idea: "Idea Submission",
    ppt: "PPT / Pitch",
    prototype: "Prototype",
    final: "Final Submission",
    results: "Results",
    certificate: "Certificate",
  };
  return labels[stage] ?? stage;
}
