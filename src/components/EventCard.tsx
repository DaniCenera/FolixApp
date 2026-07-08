import { Calendar, Heart, MapPin, Navigation, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import { useEvents } from "../state/EventsContext";
import type { EventItem } from "../types/event";
import { formatDate } from "../utils/filters";

export function EventCard({ event }: { event: EventItem }) {
  const { isFavorite, toggleFavorite } = useEvents();
  const saved = isFavorite(event.id);

  return (
    <article className="event-card">
      <div className="relative h-52 overflow-hidden rounded-[1.4rem]">
        <img src={event.image} alt="" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        {event.featured && <span className="badge absolute left-3 top-3 bg-bandera text-pizarra">Destacado</span>}
        <span className={`badge absolute bottom-3 left-3 ${event.priceType === "gratis" ? "bg-monte text-white" : "bg-white text-cantabrico"}`}>
          {event.priceLabel}
        </span>
      </div>

      <div className="grid flex-1 gap-4 pt-4">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="tag">{event.category}</span>
            <span className="tag tag-blue">{event.zone}</span>
          </div>
          <h3 className="text-xl font-black tracking-tight text-pizarra">{event.title}</h3>
        </div>

        <div className="grid gap-2 text-sm font-semibold text-pizarra/70">
          <span className="flex items-center gap-2">
            <Calendar size={17} className="text-asturias" />
            {formatDate(event.date)} · {event.time}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={17} className="text-asturias" />
            {event.concejo} · {event.zone}
          </span>
          <span className="flex items-center gap-2">
            <Navigation size={17} className="text-asturias" />
            A {event.distanceKm} km
          </span>
        </div>

        <div className="mt-auto flex gap-2">
          <button className={`secondary-button flex-1 ${saved ? "saved" : ""}`} onClick={() => toggleFavorite(event.id)}>
            <Heart size={18} fill={saved ? "currentColor" : "none"} />
            Guardar
          </button>
          <Link className="primary-button flex-1" to={`/evento/${event.id}`}>
            <Ticket size={18} />
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
