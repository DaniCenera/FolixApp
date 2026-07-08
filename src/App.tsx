import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { DetailPage } from "./pages/DetailPage";
import { ExplorePage } from "./pages/ExplorePage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { HomePage } from "./pages/HomePage";
import { MapPage } from "./pages/MapPage";
import { PublishPage } from "./pages/PublishPage";

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explorar" element={<ExplorePage />} />
        <Route path="/evento/:id" element={<DetailPage />} />
        <Route path="/mapa" element={<MapPage />} />
        <Route path="/mis-folixas" element={<FavoritesPage />} />
        <Route path="/publicar" element={<PublishPage />} />
      </Routes>
    </Layout>
  );
}
