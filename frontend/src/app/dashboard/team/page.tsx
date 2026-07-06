import { format } from "date-fns";
import {
  Check,
  CheckSquare,
  Circle,
  Plus,
  User,
} from "lucide-react";
import { Header } from "@/components/Header";
import { getTeam } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { TaskStatus } from "@/types";

const statusStyles: Record<TaskStatus, string> = {
  todo: "bg-border text-muted-foreground",
  "in-progress": "bg-accent-muted text-accent",
  done: "bg-success-muted text-success",
};

const statusLabels: Record<TaskStatus, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export default async function TeamPage() {
  const team = await getTeam();

  return (
    <>
      <Header
        title="Team Collaboration"
        description={`${team.name} — ${team.eventTitle}`}
        action={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg gradient-bg px-4 py-2.5 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" />
            Invite Member
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Members */}
        <section className="rounded-xl border border-border bg-card p-6 lg:col-span-1">
          <h2 className="mb-4 text-lg font-semibold">Team Members</h2>
          <ul className="space-y-3">
            {team.members.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-muted text-accent">
                  <User className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{member.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {member.role}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Tasks */}
        <section className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold">Tasks</h2>
          <ul className="space-y-3">
            {team.tasks.map((task) => {
              const assignee = team.members.find(
                (m) => m.id === task.assigneeId,
              );
              return (
                <li
                  key={task.id}
                  className="flex items-start gap-3 rounded-lg border border-border-subtle bg-background p-4"
                >
                  <div
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded",
                      task.status === "done"
                        ? "bg-success text-white"
                        : "border border-border",
                    )}
                  >
                    {task.status === "done" && <Check className="h-3 w-3" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p
                        className={cn(
                          "text-sm font-medium",
                          task.status === "done" && "line-through text-muted-foreground",
                        )}
                      >
                        {task.title}
                      </p>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-medium",
                          statusStyles[task.status],
                        )}
                      >
                        {statusLabels[task.status]}
                      </span>
                    </div>
                    {task.description && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {task.description}
                      </p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      {assignee && <span>Assigned to {assignee.name}</span>}
                      {task.dueDate && (
                        <span>
                          Due {format(new Date(task.dueDate), "MMM d, yyyy")}
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Checklist */}
      <section className="mt-6 rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-accent" />
          <h2 className="text-lg font-semibold">Event Checklist</h2>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {team.checklist.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background p-3"
            >
              <div
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded",
                  item.completed
                    ? "bg-success text-white"
                    : "border border-border",
                )}
              >
                {item.completed ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Circle className="h-3 w-3 text-muted-foreground" />
                )}
              </div>
              <span
                className={cn(
                  "text-sm",
                  item.completed && "text-muted-foreground line-through",
                )}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
