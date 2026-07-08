import { divIcon } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Link } from "react-router-dom";
import { useEvents } from "../state/EventsContext";
import { formatDate } from "../utils/filters";

const markerIcon = divIcon({
  className: "folixapp-marker",
  html: "<span></span>",
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export function MapPage() {
  const { events } = useEvents();

  return (
    <section className="section-wrap py-10">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Asturias de un vistazo</p>
          <h1>Mapa de folixas</h1>
        </div>
        <span className="count-pill">{events.length} marcadores</span>
      </div>

      <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-soft">
        <MapContainer center={[43.36, -5.85]} zoom={9} scrollWheelZoom className="h-[72vh] min-h-[520px] w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {events.map((event) => (
            <Marker key={event.id} position={event.coordinates} icon={markerIcon}>
              <Popup>
                <div className="w-52">
                  <strong className="block text-base text-pizarra">{event.title}</strong>
                  <span className="mt-1 block text-sm text-pizarra/70">{formatDate(event.date)} · {event.time}</span>
                  <Link className="mt-3 inline-flex rounded-full bg-asturias px-4 py-2 text-sm font-black text-white" to={`/evento/${event.id}`}>
                    Ver detalle
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </section>
  );
}
