import { useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import { Link } from "react-router";
import { useSoftMotion } from "../motion";
import FeatureIcon from "./FeatureIcon";
import { AppWindow, ChevronDown, Files, Gem } from "lucide-react";

// Referencia del BCE del 30/12/2026.
const currencies = {
  EUR: { rate: 1, symbol: "€", suffix: "" },
  USD: { rate: 1.06, symbol: "$", suffix: " USD" },
  MXN: { rate: 21.12, symbol: "$", suffix: " MXN" },
};

const planIcons = { starter: AppWindow, business: Files, custom: Gem };

export default function PricingPlan({ plan, featured = false }) {
  const [expanded, setExpanded] = useState(false);
  const [currency, setCurrency] = useState("EUR");
  const reduceMotion = useSoftMotion();
  const PlanIcon = planIcons[plan.id];
  const format = currencies[currency];
  const value = Math.round(plan.eur * format.rate);
  const formattedValue = value.toLocaleString("es-ES");
  const accessiblePrice = (plan.from ? "Desde " : "") + (currency === "EUR" ? formattedValue + " €" : format.symbol + formattedValue + format.suffix);
  return <article className={`pricing-plan ${featured ? "featured" : ""} ${expanded ? "expanded" : ""}`}>
    <div className="pricing-summary">
      <PlanIcon className="pricing-icon" size={34} aria-hidden="true"/>
      <span className="pricing-eyebrow">{plan.eyebrow}</span><h3>{plan.name}</h3><p>{plan.audience}</p>
      <div className="pricing-bottom">
        <strong className="price-readout" role="status" aria-label={accessiblePrice}>
          {plan.from && <span className="price-prefix" aria-hidden="true">Desde</span>}
          <span className="price-value" aria-hidden="true">
            <LazyMotion features={domAnimation}><AnimatePresence mode="popLayout" initial={false}>
              <m.span className="price-number" key={`number-${currency}`}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -7 }}
                transition={{ duration: .18, ease: [.22, .8, .25, 1] }}
              >{currency === "EUR" ? formattedValue : format.symbol + formattedValue}</m.span>
              <m.span className={"price-currency" + (currency === "EUR" ? "" : " price-code")} key={`currency-${currency}`}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: .16, ease: "easeOut" }}
              >{currency === "EUR" ? "€" : currency}</m.span>
            </AnimatePresence></LazyMotion>
          </span>
        </strong>
        <small className="price-tax">IVA no incluido</small>
      </div>
    </div>
    <ul className="plan-features">{plan.features.map(item => <li key={item}><FeatureIcon name={item}/>{item}</li>)}</ul>
    <div className="pricing-details">
      <div className="currency-picker"><span>Mostrar precio en</span><div>{Object.keys(currencies).map(key => <button type="button" key={key} aria-pressed={currency === key} className={currency === key ? "selected" : ""} onClick={() => setCurrency(key)}>{key}</button>)}</div></div>
      <p className="pricing-note">{currency !== "EUR" ? "Conversión orientativa. Precio base en EUR. " : ""}El presupuesto detallará cualquier coste externo antes de contratar.</p>
      <button type="button" className="plan-toggle" aria-expanded={expanded} aria-controls={`details-${plan.id}`} onClick={() => setExpanded(!expanded)}> {expanded ? "Cerrar detalles" : "Detalles del alcance"} <ChevronDown size={16}/></button>
      <div id={`details-${plan.id}`} hidden={!expanded}><p>{plan.description} {plan.delivery}</p></div>
      <Link className="action" to={`/cotizar?plan=${plan.id}`}>Solicitar presupuesto</Link>
    </div>
  </article>;
}
