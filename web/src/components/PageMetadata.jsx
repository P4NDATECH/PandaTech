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
    if (canonical) {
      canonical.href = new URL(path, canonical.href).href;
      set('meta[property="og:url"]', canonical.href);
    }
  }, [pathname]);
  return null;
}
