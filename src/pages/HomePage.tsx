import { ArrowRight, LocateFixed, Search } from "lucide-react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EventGrid } from "../components/EventGrid";
import { useEvents } from "../state/EventsContext";

const quickButtons = [
  { label: "Hoy", href: "/explorar?date=2026-07-08" },
  { label: "Este fin de semana", href: "/explorar?date=2026-07-12" },
  { label: "Gratis", href: "/explorar?priceType=gratis" },
  { label: "Cerca de mí", href: "/explorar?distance=30" },
  { label: "Fiestes de prau", href: "/explorar?category=Fiestes%20de%20prau" },
  { label: "Conciertos", href: "/explorar?category=Conciertos" },
];

export function HomePage() {
  const { events } = useEvents();
  const navigate = useNavigate();
  const featured = events.filter((event) => event.featured).slice(0, 6);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("query") || "");
    navigate(`/explorar?query=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl content-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <span className="mb-4 inline-flex rounded-full bg-bandera px-4 py-2 text-sm font-black text-pizarra">
              Toda la folixa de Asturias en un solo sitio.
            </span>
            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">¿Qué folixa hay hoy?</h1>
            <p className="mt-5 max-w-2xl text-lg font-medium text-white/90">
              Conciertos, fiestas de prau, mercados, teatro, cine y planes familiares para descubrir Asturias por fecha, zona o cercanía.
            </p>

            <form onSubmit={submitSearch} className="mt-8 grid gap-3 rounded-[2rem] bg-white/95 p-3 shadow-soft sm:grid-cols-[1fr_auto]">
              <label className="search-field bg-crema">
                <Search size={20} />
                <input name="query" placeholder="Busca una folixa, concejo o categoría" />
              </label>
              <button className="primary-button min-h-14 px-6">
                Explorar
                <ArrowRight size={19} />
              </button>
            </form>

            <div className="mt-5 flex flex-wrap gap-2">
              {quickButtons.map((button) => (
                <button
                  key={button.label}
                  className="quick-chip"
                  onClick={() => navigate(button.href)}
                >
                  {button.label === "Cerca de mí" && <LocateFixed size={16} />}
                  {button.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Lo que suena estos días</p>
            <h2>Eventos destacados</h2>
          </div>
          <Link to="/explorar" className="text-link">
            Ver todos <ArrowRight size={17} />
          </Link>
        </div>
        <EventGrid events={featured} />
      </section>

      <section className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Busca por mapa mental asturiano</p>
            <h2>Por zonas</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { zone: "Oriente", text: "Costa, villas marineras, romerías y naturaleza." },
            { zone: "Centro", text: "Ciudades, cuencas, teatros, festivales y mercados." },
            { zone: "Occidente", text: "Puertos, ferias gastronómicas, montaña y tradición." },
          ].map((item) => (
            <Link key={item.zone} to={`/explorar?zone=${item.zone}`} className="zone-card">
              <span>{item.zone}</span>
              <p>{item.text}</p>
              <ArrowRight size={20} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section-wrap pb-20">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Para no pensarlo mucho</p>
            <h2>Planes recomendados</h2>
          </div>
        </div>
        <EventGrid events={events.filter((event) => event.priceType === "gratis").slice(0, 3)} />
      </section>
    </>
  );
}
