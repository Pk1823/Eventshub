import {
  Award,
  Check,
  Circle,
  FileText,
  Flag,
  Lightbulb,
  Presentation,
  UserPlus,
  Users,
} from "lucide-react";
import type { LifecycleStage } from "@/types";
import { cn, formatStage } from "@/lib/utils";

const STAGES: LifecycleStage[] = [
  "registration",
  "team",
  "idea",
  "ppt",
  "prototype",
  "final",
  "results",
  "certificate",
];

const stageIcons: Record<LifecycleStage, typeof Circle> = {
  registration: UserPlus,
  team: Users,
  idea: Lightbulb,
  ppt: Presentation,
  prototype: FileText,
  final: Flag,
  results: Award,
  certificate: Award,
};

interface ProgressTrackerProps {
  stages: Record<LifecycleStage, { completed: boolean; completedAt?: string }>;
  currentStage: LifecycleStage;
  compact?: boolean;
}

export function ProgressTracker({
  stages,
  currentStage,
  compact = false,
}: ProgressTrackerProps) {
  const currentIdx = STAGES.indexOf(currentStage);

  if (compact) {
    const completed = STAGES.filter((s) => stages[s].completed).length;
    const pct = Math.round((completed / STAGES.length) * 100);
    return (
      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-accent">{pct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full gradient-bg transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-border" />
      <ul className="space-y-4">
        {STAGES.map((stage, idx) => {
          const completed = stages[stage].completed;
          const isCurrent = stage === currentStage;
          const isPast = idx < currentIdx;
          const Icon = stageIcons[stage];

          return (
            <li key={stage} className="relative flex items-start gap-4">
              <div
                className={cn(
                  "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  completed || isPast
                    ? "border-accent bg-accent text-white"
                    : isCurrent
                      ? "border-accent bg-accent-muted text-accent"
                      : "border-border bg-card text-muted-foreground",
                )}
              >
                {completed ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </div>
              <div className="min-w-0 flex-1 pt-1.5">
                <p
                  className={cn(
                    "text-sm font-medium",
                    isCurrent && "text-accent",
                    !completed && !isCurrent && "text-muted-foreground",
                  )}
                >
                  {formatStage(stage)}
                </p>
                {stages[stage].completedAt && (
                  <p className="text-xs text-muted-foreground">
                    Completed{" "}
                    {new Date(stages[stage].completedAt!).toLocaleDateString()}
                  </p>
                )}
                {isCurrent && !completed && (
                  <span className="mt-1 inline-block rounded-full bg-accent-muted px-2 py-0.5 text-xs font-medium text-accent">
                    In progress
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
