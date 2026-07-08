export type Zone = "Oriente" | "Centro" | "Occidente";

export type Category =
  | "Conciertos"
  | "Fiestes de prau"
  | "Romerías"
  | "Festivales"
  | "Gastronomía"
  | "Mercados y ferias"
  | "Teatro"
  | "Cine"
  | "Exposiciones"
  | "Infantil"
  | "Tradición"
  | "Deporte"
  | "Naturaleza";

export type PriceType = "gratis" | "pago";

export type EventItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  place: string;
  concejo: string;
  zone: Zone;
  category: Category;
  priceType: PriceType;
  priceLabel: string;
  ticketUrl?: string;
  organizer: string;
  image: string;
  distanceKm: number;
  featured?: boolean;
  coordinates: [number, number];
};

export type EventFilters = {
  date: string;
  zone: "" | Zone;
  concejo: string;
  category: "" | Category;
  priceType: "" | PriceType;
  distance: string;
  query: string;
};
