import { Check, X } from "lucide-react";
import { comparison, plans } from "../data/catalog";
import { priceText } from "../data/price";
import FeatureIcon from "./FeatureIcon";
import { Reveal } from "./ui";

// Los roles explícitos conservan la semántica de tabla cuando el CSS la reordena en móvil.
export default function PlanComparison({ currency }) {
  return <Reveal className="plan-comparison">
    <h3 id="comparativa">Qué incluye cada plan</h3>
    <table role="table" aria-labelledby="comparativa">
      <thead role="rowgroup"><tr role="row">
        <th role="columnheader" scope="col">Beneficio</th>
        {plans.map(plan => <th role="columnheader" scope="col" key={plan.id}>{plan.name}<small>{plan.from && "Desde "}{priceText(plan, currency)}</small></th>)}
      </tr></thead>
      <tbody role="rowgroup">{comparison.map((row, index) => <tr role="row" key={row.id} style={{ "--row": index }}>
        <th role="rowheader" scope="row"><FeatureIcon name={row.id} size={26}/><span>{row.label}<small>{row.copy}</small></span></th>
        {plans.map(plan => {
          const included = row.plans.includes(plan.id);
          return <td role="cell" key={plan.id}><span className={`mark ${included ? "yes" : "no"}`}><i>{included ? <Check size={18} aria-hidden="true"/> : <X size={18} aria-hidden="true"/>}</i>{included ? "Sí" : "No"}</span></td>;
        })}
      </tr>)}</tbody>
    </table>
    <p>Precios sin IVA. El dominio, el alojamiento y los servicios de terceros se detallan en el presupuesto antes de contratar.</p>
  </Reveal>;
}
