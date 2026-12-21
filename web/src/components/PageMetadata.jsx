import { useEffect } from "react";
import { useLocation } from "react-router";
import { pageTitle, routeMeta } from "../data/routeMeta";

export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const title = pageTitle(path);
    const description = routeMeta[path]?.[1] || "Página no encontrada.";
    document.title = title;
    const set = (selector, value) => document.querySelector(selector)?.setAttribute("content", value);
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', description);
    const canonical = document.querySelector('link[rel="canonical"]');
    const base = import.meta.env.VITE_SITE_URL;
    if (canonical && base) canonical.href = new URL(path, base).href;
  }, [pathname]);
  return null;
}
