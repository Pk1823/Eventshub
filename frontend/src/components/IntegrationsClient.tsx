"use client";

import { Calendar, Check, Mail, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { getIntegrations } from "@/lib/api";
import type { Integration } from "@/types";
import { cn } from "@/lib/utils";

const iconMap = {
  gmail: Mail,
  calendar: Calendar,
  discord: MessageCircle,
};

interface IntegrationsClientProps {
  initialIntegrations?: Integration[];
}

export function IntegrationsClient({
  initialIntegrations,
}: IntegrationsClientProps = {}) {
  const [integrations, setIntegrations] = useState<Integration[]>(
    initialIntegrations ?? [],
  );
  const [loading, setLoading] = useState(!initialIntegrations?.length);
  const [connecting, setConnecting] = useState<string | null>(null);

  useEffect(() => {
    getIntegrations()
      .then(setIntegrations)
      .finally(() => setLoading(false));
  }, []);

  async function handleConnect(id: string) {
    setConnecting(id);
    await new Promise((r) => setTimeout(r, 800));
    setIntegrations((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, connected: true, connectedAt: new Date().toISOString() }
          : i,
      ),
    );
    setConnecting(null);
  }

  return (
    <>
      <Header
        title="Integrations"
        description="Connect your tools to sync events, deadlines, and team updates."
      />

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        </div>
      ) : (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => {
          const Icon = iconMap[integration.id];
          return (
            <article
              key={integration.id}
              className="flex flex-col rounded-xl border border-border bg-card p-6 card-hover"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-muted text-accent">
                  <Icon className="h-6 w-6" />
                </div>
                {integration.connected && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-success-muted px-2.5 py-0.5 text-xs font-medium text-success">
                    <Check className="h-3 w-3" />
                    Connected
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{integration.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {integration.description}
              </p>
              <button
                type="button"
                disabled={integration.connected || connecting === integration.id}
                onClick={() => handleConnect(integration.id)}
                className={cn(
                  "mt-6 w-full rounded-lg py-2.5 text-sm font-medium transition-colors",
                  integration.connected
                    ? "cursor-default border border-border text-muted-foreground"
                    : "gradient-bg text-white hover:opacity-90 disabled:opacity-50",
                )}
              >
                {connecting === integration.id
                  ? "Connecting..."
                  : integration.connected
                    ? "Connected"
                    : "Connect"}
              </button>
            </article>
          );
        })}
      </div>
      )}
    </>
  );
}
