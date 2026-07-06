import { format } from "date-fns";
import { Award, Download, ExternalLink } from "lucide-react";
import { Header } from "@/components/Header";
import { getPortfolio } from "@/lib/api";
import { formatDomain, formatPlatform } from "@/lib/utils";

export default async function PortfolioPage() {
  const portfolio = await getPortfolio();

  return (
    <>
      <Header
        title="Portfolio"
        description="Auto-generated showcase of your event participation and achievements."
        action={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-card"
          >
            <Download className="h-4 w-4" />
            Export PDF
          </button>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <p className="text-3xl font-bold gradient-text">{portfolio.length}</p>
          <p className="mt-1 text-sm text-muted-foreground">Events Completed</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <p className="text-3xl font-bold text-success">
            {portfolio.filter((p) => p.result?.includes("Place") || p.result === "1st Place").length}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Podium Finishes</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <p className="text-3xl font-bold text-purple">
            {portfolio.filter((p) => p.certificateUrl).length}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Certificates</p>
        </div>
      </div>

      <div className="space-y-4">
        {portfolio.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-border bg-card p-6 card-hover"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold">
                      {item.projectTitle ?? item.eventTitle}
                    </h3>
                    {item.result && (
                      <span className="rounded-full bg-success-muted px-2.5 py-0.5 text-xs font-medium text-success">
                        {item.result}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.eventTitle} · {formatPlatform(item.platform)} ·{" "}
                    {formatDomain(item.domain)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Completed {format(new Date(item.completedAt), "MMMM yyyy")}
                  </p>
                  {item.techStack.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-border-subtle px-2 py-0.5 text-xs text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {item.certificateUrl && (
                <a
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm text-accent hover:text-accent-hover"
                >
                  <ExternalLink className="h-4 w-4" />
                  Certificate
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
