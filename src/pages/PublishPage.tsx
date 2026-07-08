import { FormEvent, useState } from "react";
import { CheckCircle2, PlusCircle } from "lucide-react";
import { categories, zones } from "../data/categories";
import { useEvents } from "../state/EventsContext";
import type { Category, EventItem, PriceType, Zone } from "../types/event";

const defaultImage = "/assets/folixapp-events.png";

export function PublishPage() {
  const { addEvent } = useEvents();
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const price = String(data.get("price") || "Gratis");
    const priceType: PriceType = price.toLowerCase().includes("gratis") || price === "0" ? "gratis" : "pago";
    const concejo = String(data.get("concejo") || "Asturias");

    const newEvent: EventItem = {
      id: `publicado-${Date.now()}`,
      title: String(data.get("title")),
      description: String(data.get("description")),
      date: String(data.get("date")),
      time: String(data.get("time")),
      place: String(data.get("place")),
      concejo,
      zone: String(data.get("zone")) as Zone,
      category: String(data.get("category")) as Category,
      priceType,
      priceLabel: priceType === "gratis" ? "Gratis" : price,
      ticketUrl: String(data.get("ticketUrl") || "") || undefined,
      organizer: "Organizador local",
      image: String(data.get("image") || "") || defaultImage,
      distanceKm: Math.floor(5 + Math.random() * 95),
      coordinates: randomAsturiasCoordinates(concejo),
      featured: false,
    };

    addEvent(newEvent);
    event.currentTarget.reset();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2800);
  };

  return (
    <section className="section-wrap py-10">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Panel organizador básico</p>
          <h1>Publicar evento</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="publish-form">
        <Field label="Título" name="title" required />
        <Field label="Fecha" name="date" type="date" required />
        <Field label="Hora" name="time" type="time" required />
        <Field label="Lugar" name="place" required />
        <Field label="Concejo" name="concejo" required />

        <label className="form-field">
          Zona
          <select name="zone" required>
            {zones.map((zone) => (
              <option key={zone}>{zone}</option>
            ))}
          </select>
        </label>

        <label className="form-field">
          Categoría
          <select name="category" required>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>

        <Field label="Precio" name="price" placeholder="Gratis, 10 EUR..." required />
        <Field label="URL de entradas" name="ticketUrl" type="url" placeholder="https://..." />
        <Field label="Imagen" name="image" type="url" placeholder="URL de imagen, opcional" />

        <label className="form-field sm:col-span-2">
          Descripción
          <textarea name="description" rows={6} required placeholder="Cuenta qué va a pasar, para quién es y qué hace especial el plan." />
        </label>

        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button className="primary-button">
            <PlusCircle size={19} />
            Guardar evento
          </button>
          {saved && (
            <span className="flex items-center gap-2 rounded-full bg-monte px-4 py-3 text-sm font-black text-white">
              <CheckCircle2 size={18} />
              Evento añadido al listado
            </span>
          )}
        </div>
      </form>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <label className="form-field">
      {label}
      <input name={name} type={type} placeholder={placeholder} required={required} />
    </label>
  );
}

function randomAsturiasCoordinates(concejo: string): [number, number] {
  const known: Record<string, [number, number]> = {
    Gijón: [43.5453, -5.6619],
    Oviedo: [43.3623, -5.8474],
    Avilés: [43.556, -5.9247],
  };
  return known[concejo] || [43.32 + Math.random() * 0.25, -6.4 + Math.random() * 1.6];
}
