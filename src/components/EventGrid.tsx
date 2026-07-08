import type { EventItem } from "../types/event";
import { EventCard } from "./EventCard";

export function EventGrid({ events, emptyText = "No hay eventos con esos filtros." }: { events: EventItem[]; emptyText?: string }) {
  if (!events.length) {
    return <div className="empty-state">{emptyText}</div>;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
