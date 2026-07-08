import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { mockEvents } from "../data/events";
import { usePersistentState } from "../hooks/usePersistentState";
import type { EventItem } from "../types/event";

type EventsContextValue = {
  events: EventItem[];
  favoriteIds: string[];
  addEvent: (event: EventItem) => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [createdEvents, setCreatedEvents] = usePersistentState<EventItem[]>("folixapp-created-events", []);
  const [favoriteIds, setFavoriteIds] = usePersistentState<string[]>("folixapp-favorites", []);

  const events = useMemo(() => [...createdEvents, ...mockEvents], [createdEvents]);

  const value = useMemo<EventsContextValue>(
    () => ({
      events,
      favoriteIds,
      addEvent: (event) => setCreatedEvents((current) => [event, ...current]),
      toggleFavorite: (id) =>
        setFavoriteIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id])),
      isFavorite: (id) => favoriteIds.includes(id),
    }),
    [events, favoriteIds, setCreatedEvents, setFavoriteIds],
  );

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error("useEvents must be used within EventsProvider");
  }
  return context;
}
