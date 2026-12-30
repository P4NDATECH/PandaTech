import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import { AppWindow, Files, Gem } from "lucide-react";
import { Link } from "react-router";
import { amount, currencies, priceText } from "../data/price";
import { useSoftMotion } from "../motion";
import FeatureIcon from "./FeatureIcon";

const planIcons = { starter: AppWindow, business: Files, custom: Gem };

export default function PricingPlan({ plan, currency, featured = false }) {
  const shift = useSoftMotion() ? 0 : 8;
  const PlanIcon = planIcons[plan.id];
  return <article className={`pricing-plan ${featured ? "featured" : ""}`}>
    <PlanIcon className="pricing-icon" size={30} aria-hidden="true"/>
    <span className="pricing-eyebrow">{plan.eyebrow}</span><h3>{plan.name}</h3><p>{plan.audience}</p>
    <strong className="price-readout" role="status" aria-label={`${plan.from ? "Desde " : ""}${priceText(plan, currency)}`}>
      {plan.from && <span className="price-prefix" aria-hidden="true">Desde</span>}
      <LazyMotion features={domAnimation}><AnimatePresence mode="popLayout" initial={false}>
        <m.span className="price-value" aria-hidden="true" key={currency} initial={{ opacity: 0, y: shift }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -shift }} transition={{ duration: .18 }}>
          {amount(plan.eur, currency)}<small>{currencies[currency].symbol}</small>
        </m.span>
      </AnimatePresence></LazyMotion>
    </strong>
    <small className="price-tax">IVA no incluido</small>
    <ul className="plan-features">{plan.features.map(item => <li key={item}><FeatureIcon name={item} size={19}/>{item}</li>)}</ul>
    <Link className="action" to={`/cotizar?plan=${plan.id}`}>Solicitar presupuesto</Link>
  </article>;
}
