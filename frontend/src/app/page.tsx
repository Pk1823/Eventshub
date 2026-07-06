import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  Compass,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Smart Discovery",
    description:
      "AI scans Devpost, HackerEarth, Unstop, and MLH to surface events matching your skills and interests.",
  },
  {
    icon: Calendar,
    title: "Lifecycle Tracking",
    description:
      "Track every stage from registration to certificate with automated deadline reminders.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Assign tasks, share checklists, and keep your hackathon team aligned in one workspace.",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description:
      "Never miss a submission deadline with intelligent notifications synced to your calendar.",
  },
  {
    icon: Target,
    title: "Progress Analytics",
    description:
      "Visual dashboards show your participation stats, win rate, and skill growth over time.",
  },
  {
    icon: Zap,
    title: "Auto Portfolio",
    description:
      "Build a professional portfolio automatically from your completed events and achievements.",
  },
];

const platforms = [
  { name: "Devpost", color: "text-blue-400" },
  { name: "HackerEarth", color: "text-green-400" },
  { name: "Unstop", color: "text-orange-400" },
  { name: "MLH", color: "text-pink-400" },
  { name: "Hack2Skill", color: "text-purple-400" },
  { name: "Eventbrite", color: "text-red-400" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border glass">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-bg">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold">
              Events<span className="gradient-text">Hub</span> AI
            </span>
          </Link>
          <nav className="hidden items-center gap-8 sm:flex">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">
              Features
            </a>
            <a href="#platforms" className="text-sm text-muted-foreground hover:text-foreground">
              Platforms
            </a>
            <Link
              href="/login"
              className="rounded-lg gradient-bg px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Sign In
            </Link>
          </nav>
          <Link
            href="/login"
            className="rounded-lg gradient-bg px-4 py-2 text-sm font-medium text-white sm:hidden"
          >
            Sign In
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute right-0 top-1/3 h-[300px] w-[400px] rounded-full bg-purple/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-muted px-4 py-1.5 text-sm text-accent-hover">
            <Sparkles className="h-4 w-4" />
            AI-Powered Event Intelligence
          </div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Your command center for{" "}
            <span className="gradient-text">hackathons & tech events</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Discover events, track your progress, collaborate with teams, and build
            your portfolio — all in one intelligent platform.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl gradient-bg px-8 py-3.5 text-base font-semibold text-white glow-accent transition-opacity hover:opacity-90"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-8 py-3.5 text-base font-medium transition-colors hover:bg-card"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="border-y border-border bg-card/50 px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
              The Problem
            </h2>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              Hackathon chaos is real
            </h3>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              {[
                "Events scattered across dozens of platforms with no unified view",
                "Missed deadlines because reminders live in scattered emails",
                "Team coordination via WhatsApp, Discord, and spreadsheets",
                "No portfolio — achievements forgotten after each event",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-success">
              The Solution
            </h2>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              One platform, full control
            </h3>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              {[
                "Centralized discovery from all major hackathon platforms",
                "AI-powered smart reminders for every submission milestone",
                "Built-in team workspace with tasks and shared checklists",
                "Auto-generated portfolio showcasing your event journey",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Everything you need to <span className="gradient-text">win</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              From discovery to certificate — EventsHub AI handles the entire
              event participation lifecycle.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-border bg-card p-6 card-hover"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-muted text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section id="platforms" className="border-t border-border bg-card/50 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Platforms we study</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Our AI continuously monitors leading hackathon and tech event platforms
            to bring you the most relevant opportunities.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {platforms.map(({ name, color }) => (
              <div
                key={name}
                className="rounded-xl border border-border bg-background px-8 py-4 text-lg font-semibold card-hover"
              >
                <span className={color}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-2xl border border-accent/30 bg-accent-muted/20 p-10 text-center sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to level up your event game?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join EventsHub AI and never miss another hackathon opportunity.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex items-center gap-2 rounded-xl gradient-bg px-8 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            Go to Dashboard
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">
              © 2026 EventsHub AI. Built for builders.
            </span>
          </div>
          <Link
            href="/login"
            className="text-sm text-accent hover:text-accent-hover"
          >
            Dashboard →
          </Link>
        </div>
      </footer>
    </div>
  );
}
