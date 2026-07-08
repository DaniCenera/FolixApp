import type { EventFilters, EventItem } from "../types/event";

export const emptyFilters: EventFilters = {
  date: "",
  zone: "",
  concejo: "",
  category: "",
  priceType: "",
  distance: "",
  query: "",
};

export function filterEvents(events: EventItem[], filters: EventFilters) {
  const query = filters.query.trim().toLowerCase();
  const maxDistance = Number(filters.distance);

  return events.filter((event) => {
    const matchesQuery =
      !query ||
      [event.title, event.description, event.place, event.concejo, event.zone, event.category].some((value) =>
        value.toLowerCase().includes(query),
      );

    return (
      matchesQuery &&
      (!filters.date || event.date === filters.date) &&
      (!filters.zone || event.zone === filters.zone) &&
      (!filters.concejo || event.concejo === filters.concejo) &&
      (!filters.category || event.category === filters.category) &&
      (!filters.priceType || event.priceType === filters.priceType) &&
      (!filters.distance || event.distanceKm <= maxDistance)
    );
  });
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(`${date}T12:00:00`));
}

export function uniqueSorted(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "es"));
}
