import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { useEffect } from "react";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Quote from "./pages/Quote";
import News from "./pages/News";
import Company from "./pages/Company";
import Legal from "./pages/Legal";
import Guide from "./pages/Guide";
import Projects from "./pages/Projects";
import FAQ from "./pages/FAQ";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return <BrowserRouter>
    <ScrollToTop />
    <Background />
    <Navbar />
    <main className="page">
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
      </Routes>
    </main>
    <Footer />
  </BrowserRouter>;
}
