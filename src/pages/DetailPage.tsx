import { ArrowLeft, Calendar, Heart, MapPin, Navigation, Ticket } from "lucide-react";
import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { EventGrid } from "../components/EventGrid";
import { useEvents } from "../state/EventsContext";
import { formatDate } from "../utils/filters";

export function DetailPage() {
  const { id } = useParams();
  const { events, isFavorite, toggleFavorite } = useEvents();
  const event = events.find((item) => item.id === id);

  if (!event) {
    return <Navigate to="/explorar" replace />;
  }

  const related = events.filter((item) => item.id !== event.id && (item.zone === event.zone || item.category === event.category)).slice(0, 3);
  const saved = isFavorite(event.id);

  return (
    <section className="pb-20">
      <div className="relative h-[46vh] min-h-[360px] overflow-hidden">
        <img src={event.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-pizarra via-pizarra/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Link to="/explorar" className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-black text-cantabrico">
            <ArrowLeft size={17} /> Volver
          </Link>
          <div className="flex flex-wrap gap-2">
            <span className="badge bg-bandera text-pizarra">{event.category}</span>
            <span className="badge bg-white text-cantabrico">{event.zone}</span>
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight text-white sm:text-6xl">{event.title}</h1>
        </div>
      </div>

      <div className="section-wrap -mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <article className="detail-panel">
          <div className="grid gap-3 sm:grid-cols-2">
            <Info icon={<Calendar size={20} />} label="Fecha y hora" value={`${formatDate(event.date)} · ${event.time}`} />
            <Info icon={<MapPin size={20} />} label="Lugar" value={`${event.place}, ${event.concejo}`} />
            <Info label="Zona" value={event.zone} />
            <Info label="Precio" value={event.priceLabel} />
          </div>

          <div className="mt-8">
            <h2 className="detail-title">Descripción</h2>
            <p className="mt-3 text-lg leading-8 text-pizarra/75">{event.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="detail-title">Organizador</h2>
            <p className="mt-3 font-semibold text-pizarra/75">{event.organizer}</p>
          </div>
        </article>

        <aside className="detail-panel h-fit">
          <div className="map-placeholder">
            <MapPin size={34} />
            <span>Mapa ficticio</span>
            <small>{event.coordinates.join(", ")}</small>
          </div>
          <div className="mt-4 grid gap-3">
            <button className={`secondary-button justify-center ${saved ? "saved" : ""}`} onClick={() => toggleFavorite(event.id)}>
              <Heart size={18} fill={saved ? "currentColor" : "none"} />
              Guardar
            </button>
            <a className="primary-button justify-center" href={`https://www.google.com/maps/search/?api=1&query=${event.coordinates[0]},${event.coordinates[1]}`} target="_blank" rel="noreferrer">
              <Navigation size={18} />
              Cómo llegar
            </a>
            {event.ticketUrl && (
              <a className="yellow-button justify-center" href={event.ticketUrl} target="_blank" rel="noreferrer">
                <Ticket size={18} />
                Comprar entradas
              </a>
            )}
          </div>
        </aside>
      </div>

      <section className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Sigue la ruta</p>
            <h2>Eventos relacionados</h2>
          </div>
        </div>
        <EventGrid events={related} />
      </section>
    </section>
  );
}

function Info({ icon, label, value }: { icon?: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-3xl bg-crema p-4">
      <span className="flex items-center gap-2 text-sm font-black uppercase text-asturias">
        {icon}
        {label}
      </span>
      <strong className="mt-2 block text-lg text-pizarra">{value}</strong>
    </div>
  );
}
