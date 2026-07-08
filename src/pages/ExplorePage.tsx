import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { EventGrid } from "../components/EventGrid";
import { Filters } from "../components/Filters";
import { useEvents } from "../state/EventsContext";
import { emptyFilters, filterEvents, uniqueSorted } from "../utils/filters";

export function ExplorePage() {
  const { events } = useEvents();
  const [params] = useSearchParams();
  const [filters, setFilters] = useState(emptyFilters);

  useEffect(() => {
    setFilters((current) => ({
      ...current,
      query: params.get("query") || "",
      date: params.get("date") || "",
      zone: (params.get("zone") as typeof current.zone) || "",
      category: (params.get("category") as typeof current.category) || "",
      priceType: (params.get("priceType") as typeof current.priceType) || "",
      distance: params.get("distance") || "",
    }));
  }, [params]);

  const concejos = useMemo(() => uniqueSorted(events.map((event) => event.concejo)), [events]);
  const filtered = useMemo(() => filterEvents(events, filters), [events, filters]);

  return (
    <section className="section-wrap py-10">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Explorar Asturias</p>
          <h1>Encuentra tu próxima folixa</h1>
        </div>
        <span className="count-pill">{filtered.length} eventos</span>
      </div>

      <Filters filters={filters} concejos={concejos} onChange={setFilters} />
      <EventGrid events={filtered} />
    </section>
  );
}
