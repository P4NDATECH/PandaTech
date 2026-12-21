import PointerSpotlight from "./components/PointerSpotlight";
import PageMetadata from "./components/PageMetadata";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router";
import { lazy, Suspense, useEffect, useRef } from "react";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
const Services = lazy(() => import("./pages/Services"));
const Quote = lazy(() => import("./pages/Quote"));
const News = lazy(() => import("./pages/News"));
const Company = lazy(() => import("./pages/Company"));
const Legal = lazy(() => import("./pages/Legal"));
const Guide = lazy(() => import("./pages/Guide"));
const Projects = lazy(() => import("./pages/Projects"));
const FAQ = lazy(() => import("./pages/FAQ"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const from = previousPath.current;
    if (from === "/cotizar" && pathname !== "/cotizar" && navigationType === "POP") {
      let savedPath = "";
      let savedScroll = null;
      try {
        savedPath = window.sessionStorage.getItem("pandatech-quote-return-path") || "";
        const value = window.sessionStorage.getItem("pandatech-quote-return-scroll");
        if (value !== null) savedScroll = Number(value);
      } catch { /* Scroll restoration still works through browser history. */ }
      previousPath.current = pathname;
      if (savedPath !== `${pathname}${window.location.search}${window.location.hash}` || !Number.isFinite(savedScroll)) return;
      const restoreFrame = requestAnimationFrame(() => requestAnimationFrame(() => {
        window.scrollTo({ top: savedScroll, left: 0, behavior: "instant" });
        try {
          window.sessionStorage.removeItem("pandatech-quote-return-path");
          window.sessionStorage.removeItem("pandatech-quote-return-scroll");
        } catch { /* Ignore unavailable session storage. */ }
      }));
      return () => cancelAnimationFrame(restoreFrame);
    }
    previousPath.current = pathname;
    if (!hash) {
      if (navigationType !== "POP") window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
    const scroll = () => {
      const node = document.getElementById(id);
      if (!node) return false;
      node.scrollIntoView();
      return true;
    };
    if (scroll()) return;
    const observer = new MutationObserver(() => { if (scroll()) observer.disconnect(); });
    observer.observe(document.querySelector("main"), { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash, navigationType]);
  return null;
}

function AppContent() {
  const { pathname } = useLocation();
  const isQuoteExperience = pathname === "/cotizar";
  useEffect(() => {
    const rememberQuoteSource = (event) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || pathname === "/cotizar") return;
      let destination;
      try { destination = new URL(link.href, window.location.href); } catch { return; }
      if (destination.origin !== window.location.origin || destination.pathname !== "/cotizar") return;
      try {
        window.sessionStorage.setItem("pandatech-quote-return-path", `${window.location.pathname}${window.location.search}${window.location.hash}`);
        window.sessionStorage.setItem("pandatech-quote-return-scroll", String(window.scrollY));
      } catch { /* Navigation remains available when storage is disabled. */ }
    };
    document.addEventListener("click", rememberQuoteSource, true);
    return () => document.removeEventListener("click", rememberQuoteSource, true);
  }, [pathname]);
  return <>
    <ScrollToTop />
    <PageMetadata />
    <PointerSpotlight />
    <Background />
    <a className="skip-link" href="#main-content">Saltar al contenido</a>
    {!isQuoteExperience && <Navbar />}
    <main className={isQuoteExperience ? "page page-quote" : "page"} id="main-content">
      <Suspense fallback={<p className="route-loading" role="status">Cargando página…</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/guia" element={<Guide />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/cotizar" element={<Quote />} />
        <Route path="/recursos" element={<News />} />
        <Route path="/empresa" element={<Company />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="*" element={<section className="page-hero"><h1>Página no encontrada</h1><a className="action" href="/">Volver al inicio</a></section>} />
      </Routes>
      </Suspense>
    </main>
    {!isQuoteExperience && <Footer />}
  </>;
}

export default function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}
