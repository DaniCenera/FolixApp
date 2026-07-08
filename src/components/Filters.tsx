import { Search } from "lucide-react";
import { categories, zones } from "../data/categories";
import type { EventFilters } from "../types/event";

type FiltersProps = {
  filters: EventFilters;
  concejos: string[];
  onChange: (filters: EventFilters) => void;
};

export function Filters({ filters, concejos, onChange }: FiltersProps) {
  const update = (key: keyof EventFilters, value: string) => onChange({ ...filters, [key]: value });

  return (
    <section className="filter-panel">
      <label className="search-field sm:col-span-2 xl:col-span-3">
        <Search size={19} />
        <input
          value={filters.query}
          onChange={(event) => update("query", event.target.value)}
          placeholder="Buscar por evento, concejo, lugar..."
        />
      </label>

      <input className="input" type="date" value={filters.date} onChange={(event) => update("date", event.target.value)} />

      <select className="input" value={filters.zone} onChange={(event) => update("zone", event.target.value)}>
        <option value="">Todas las zonas</option>
        {zones.map((zone) => (
          <option key={zone}>{zone}</option>
        ))}
      </select>

      <select className="input" value={filters.concejo} onChange={(event) => update("concejo", event.target.value)}>
        <option value="">Todos los concejos</option>
        {concejos.map((concejo) => (
          <option key={concejo}>{concejo}</option>
        ))}
      </select>

      <select className="input" value={filters.category} onChange={(event) => update("category", event.target.value)}>
        <option value="">Todas las categorías</option>
        {categories.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>

      <select className="input" value={filters.priceType} onChange={(event) => update("priceType", event.target.value)}>
        <option value="">Cualquier precio</option>
        <option value="gratis">Gratis</option>
        <option value="pago">Pago</option>
      </select>

      <select className="input" value={filters.distance} onChange={(event) => update("distance", event.target.value)}>
        <option value="">Cualquier distancia</option>
        <option value="10">Hasta 10 km</option>
        <option value="30">Hasta 30 km</option>
        <option value="60">Hasta 60 km</option>
        <option value="100">Hasta 100 km</option>
      </select>
    </section>
  );
}
