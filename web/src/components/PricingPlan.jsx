import { useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { plans } from "../data/catalog";

const currencies = { EUR: { label: "EUR", symbol: "€", rate: 1 }, USD: { label: "USD", symbol: "$", rate: 1.08 }, MXN: { label: "MXN", symbol: "$", rate: 20.1 } };
export default function PricingPlan({ plan, featured = false }) {
  const [expanded, setExpanded] = useState(false);
  const [currency, setCurrency] = useState("EUR");
  const money = currencies[currency];
  const value = Math.round(plan.eur * money.rate);
  return <article className={`pricing-plan ${featured ? "featured" : ""} ${expanded ? "expanded" : ""}`}>
    <button className="pricing-summary" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>
      <span className="pricing-eyebrow">{plan.eyebrow}</span><h3>{plan.name}</h3><p>{plan.audience}</p><div className="pricing-bottom"><strong>Desde {money.symbol}{value.toLocaleString("es-ES")}</strong><span>{expanded ? <X /> : <ChevronDown />} {expanded ? "Cerrar" : "Ver detalles"}</span></div>
    </button>
    {expanded && <div className="pricing-details">
      <p className="pricing-description">{plan.description}</p>
      <div className="currency-picker"><span>Mostrar precio en</span><div>{Object.keys(currencies).map(key => <button key={key} className={currency === key ? "selected" : ""} onClick={() => setCurrency(key)}>{key}</button>)}</div></div>
      <div className="price-large"><span>Desde</span><strong>{money.symbol}{value.toLocaleString("es-ES")}</strong><small>{currency === "EUR" ? "Precio base" : "Conversión orientativa"}</small></div>
      <ul>{plan.features.map(item => <li key={item}><Check />{item}</li>)}</ul><p className="pricing-note">{plan.delivery} Los precios en USD y MXN son orientativos.</p>
      <a className="action" href={`/cotizar?plan=${plan.id}`}>Solicitar presupuesto</a>
    </div>}
  </article>;
}
