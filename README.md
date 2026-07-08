# Folixapp

MVP web responsive de agenda cultural para Asturias.

## Instalación

```bash
npm install
npm run dev
```

Después abre la URL local que muestre Vite, normalmente `http://localhost:5173`.

## Qué incluye

- Home visual con buscador, accesos rápidos, eventos destacados, zonas y recomendaciones.
- Listado con filtros por fecha, zona, concejo, categoría, precio, distancia y texto libre.
- Ficha de evento con imagen, datos, botones de guardar, cómo llegar y comprar entradas cuando aplica.
- Vista de mapa con Leaflet y marcadores de eventos.
- Favoritos persistentes en `localStorage`.
- Panel organizador básico para publicar eventos y guardarlos en `localStorage`.
- 15 eventos ficticios repartidos por Asturias.

## Estructura

```text
src/
  components/     Componentes reutilizables
  data/           Categorías y eventos mock
  hooks/          Estado persistente
  pages/          Pantallas principales
  state/          Contexto global de eventos
  types/          Tipos TypeScript
  utils/          Filtros y almacenamiento
public/assets/    Imágenes locales de la MVP
```

## Stack

React, Vite, TypeScript, Tailwind CSS, React Router, Leaflet y `localStorage`.
