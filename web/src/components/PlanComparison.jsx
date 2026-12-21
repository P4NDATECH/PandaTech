import { plans } from "../data/catalog";

export default function PlanComparison() {
  const rows = [
    ["Tipo de proyecto", "Landing page", "Web multipágina", "Desarrollo a medida"],
    ["Diseño", "Personalizado según paquete", "Personalizado", "Exclusivo"],
    ["Adaptación móvil", "Incluida", "Incluida", "Según proyecto"],
    ["SEO básico", "Incluido", "Incluido", "Según alcance"],
    ["Formularios", "Contacto", "Incluidos", "Según alcance"],
    ["Integraciones", "Según alcance", "Según alcance", "Incluidas según proyecto"],
  ];
  return <details className="plan-comparison">
    <summary>Comparar los tres planes</summary>
    <div className="comparison-scroll" tabIndex={0} role="region" aria-label="Comparación de planes">
      <table><thead><tr><th scope="col">Características</th>{plans.map(p => <th scope="col" key={p.id}>{p.name}</th>)}</tr></thead>
      <tbody>{rows.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody></table>
    </div>
    <p>Los detalles y costes de terceros se concretan en el presupuesto antes de contratar.</p>
  </details>;
}
