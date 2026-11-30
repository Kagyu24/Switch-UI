import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Titlescreen from "../Pages/Titlescreen";
import { NotFound } from "../Pages/ErrorScreen";

// Each screen is its own download, so the lock screen appears quickly...
const pages = {
  menu: () => import("../Pages/Menu"),
  library: () => import("../Pages/GamesLibrary"),
  settings: () => import("../Pages/SystemSettings"),
  profile: () => import("../Pages/ProfilePage"),
  album: () => import("../Pages/Album"),
  news: () => import("../Pages/News"),
  eshop: () => import("../Pages/EShop"),
};
const Menu = lazy(pages.menu);
const GamesLibrary = lazy(pages.library);
const SystemSettings = lazy(pages.settings);
const ProfilePage = lazy(pages.profile);
const Album = lazy(pages.album);
const News = lazy(pages.news);
const EShop = lazy(pages.eshop);

export const AnimatedRoutes = () => {
  const location = useLocation();

  // ...and the rest load quietly in the background right after, so moving
  // between screens never waits.
  useEffect(() => {
    const id = setTimeout(() => Object.values(pages).forEach((load) => load()), 1500);
    return () => clearTimeout(id);
  }, []);

  return (
    <Suspense fallback={null}>
      {/* "wait" lets the old screen finish leaving before the new one zooms in. */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Titlescreen />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/gamelibrary" element={<GamesLibrary />} />
          <Route path="/settings" element={<SystemSettings />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/album" element={<Album />} />
          <Route path="/news" element={<News />} />
          <Route path="/eshop" element={<EShop />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};
