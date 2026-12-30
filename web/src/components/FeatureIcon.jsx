import { AppWindow, Blocks, Check, Files, Gem, Mail, MousePointerClick, Palette, Plug, Search, ShoppingCart, SlidersHorizontal, Smartphone, Wrench } from "lucide-react";

const icons = {
  design: Palette, mobile: Smartphone, form: Mail, seo: Search, pages: Files, motion: MousePointerClick,
  exclusive: Gem, integrations: Plug, advanced: SlidersHorizontal, shop: ShoppingCart, architecture: Blocks,
  "Landing page profesional": AppWindow, "Diseño responsive": Smartphone, "Formulario de contacto": Mail, "SEO básico": Search,
  "Diseño personalizado dentro del alcance del paquete": Palette, "Web multipágina": Files, "Diseño personalizado": Palette,
  "Animaciones e interacciones": MousePointerClick, Formularios: Mail, "Adaptación móvil": Smartphone,
  "Desarrollo personalizado": Wrench, "Funcionalidades avanzadas": SlidersHorizontal, Integraciones: Plug,
  "Diseño exclusivo": Gem, "Arquitectura adaptada al proyecto": Blocks,
};

export default function FeatureIcon({ name, size = 20 }) {
  const Icon = icons[name] ?? Check;
  return <Icon size={size} aria-hidden="true"/>;
}
