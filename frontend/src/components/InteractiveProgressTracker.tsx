"use client";

import {
  Award,
  Check,
  Circle,
  FileText,
  Flag,
  Lightbulb,
  Loader2,
  Presentation,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { LifecycleStage, UserEvent } from "@/types";
import { updateStage } from "@/lib/api";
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

interface InteractiveProgressTrackerProps {
  userEvent: UserEvent;
  onUpdate: (updated: UserEvent) => void;
  compact?: boolean;
}

export function InteractiveProgressTracker({
  userEvent,
  onUpdate,
  compact = false,
}: InteractiveProgressTrackerProps) {
  const { stages, currentStage } = userEvent;
  const [updating, setUpdating] = useState<LifecycleStage | null>(null);

  async function toggleStage(stage: LifecycleStage) {
    const isCompleted = stages[stage].completed;
    setUpdating(stage);
    try {
      const updated = await updateStage(
        userEvent.id,
        stage,
        isCompleted ? "pending" : "completed",
      );
      onUpdate(updated);
    } finally {
      setUpdating(null);
    }
  }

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
      <div className="absolute bottom-5 left-5 top-5 w-0.5 bg-border" />
      <ul className="space-y-4">
        {STAGES.map((stage, idx) => {
          const completed = stages[stage].completed;
          const isCurrent = stage === currentStage;
          const isPast = idx < currentIdx;
          const Icon = stageIcons[stage];
          const isUpdating = updating === stage;

          return (
            <li key={stage} className="relative flex items-start gap-4">
              <button
                type="button"
                disabled={isUpdating}
                onClick={() => toggleStage(stage)}
                className={cn(
                  "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  completed || isPast
                    ? "border-accent bg-accent text-white hover:opacity-80"
                    : isCurrent
                      ? "border-accent bg-accent-muted text-accent hover:bg-accent/20"
                      : "border-border bg-card text-muted-foreground hover:border-accent/50",
                )}
                title={completed ? "Mark as incomplete" : "Mark as complete"}
              >
                {isUpdating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : completed ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </button>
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
