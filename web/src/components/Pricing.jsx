import { useState } from "react";
import { plans } from "../data/catalog";
import { currencies } from "../data/price";
import PlanComparison from "./PlanComparison";
import PricingPlan from "./PricingPlan";
import { Reveal } from "./ui";

export default function Pricing() {
  const [currency, setCurrency] = useState("EUR");
  return <>
    <div className="currency-picker" role="group" aria-label="Moneda de los precios">
      {Object.keys(currencies).map(key => <button type="button" key={key} aria-pressed={currency === key} className={currency === key ? "selected" : ""} onClick={() => setCurrency(key)}>{key}</button>)}
      {currency !== "EUR" && <span>Conversión orientativa desde euros</span>}
    </div>
    <div className="pricing-grid">{plans.map((plan, i) => <Reveal key={plan.id} delay={i * .08}><PricingPlan plan={plan} currency={currency} featured={i === 1}/></Reveal>)}</div>
    <PlanComparison currency={currency}/>
  </>;
}
