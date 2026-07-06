import { DiscoverClient } from "@/components/DiscoverClient";
import { getEvents } from "@/lib/api";

export default async function DiscoverPage() {
  const events = await getEvents();
  return <DiscoverClient events={events} />;
}
