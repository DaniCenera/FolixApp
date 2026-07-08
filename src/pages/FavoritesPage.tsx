import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { EventGrid } from "../components/EventGrid";
import { useEvents } from "../state/EventsContext";

export function FavoritesPage() {
  const { events, favoriteIds } = useEvents();
  const favorites = events.filter((event) => favoriteIds.includes(event.id));

  return (
    <section className="section-wrap py-10">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Tu agenda</p>
          <h1>Mis folixas</h1>
        </div>
        <span className="count-pill"><Heart size={17} /> {favorites.length}</span>
      </div>
      <EventGrid
        events={favorites}
        emptyText="Aún no guardaste ninguna folixa. Explora eventos y pulsa Guardar para montar tu agenda."
      />
      {!favorites.length && (
        <div className="mt-6">
          <Link to="/explorar" className="primary-button inline-flex">Explorar eventos</Link>
        </div>
      )}
    </section>
  );
}
