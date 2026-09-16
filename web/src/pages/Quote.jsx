import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  LockKeyhole,
  LoaderCircle,
  Sparkles,
} from "lucide-react";
import { useSearchParams } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";

const projectTypes = [
  { value: "Web corporativa", title: "Web corporativa", copy: "Una presencia profesional para tu empresa o marca." },
  { value: "Landing page", title: "Landing page", copy: "Una página enfocada en una campaña, producto o conversión." },
  { value: "Tienda online", title: "Tienda online", copy: "Catálogo, carrito y experiencia de compra." },
  { value: "Portfolio", title: "Portfolio", copy: "Muestra tu trabajo con una presentación cuidada." },
  { value: "Aplicación web", title: "Aplicación web", copy: "Usuarios, datos y funcionalidades dentro del navegador." },
  { value: "Sistema personalizado", title: "Sistema personalizado", copy: "Una solución diseñada alrededor de tu forma de trabajar." },
  { value: "Otro", title: "Todavía no lo sé", copy: "Cuéntanos la idea y te ayudamos a definirla." },
];

const goals = [
  "Presentar mi negocio",
  "Conseguir clientes",
  "Vender online",
  "Automatizar procesos",
  "Gestionar usuarios o datos",
  "Crear una herramienta propia",
];

const plans = [
  { value: "starter", title: "Starter", price: "499 €", copy: "Para proyectos web claros y enfocados." },
  { value: "business", title: "Business", price: "899 €", copy: "Para experiencias más completas y orientadas a crecimiento." },
  { value: "custom", title: "Custom", price: "Desde 1.499 €", copy: "Para aplicaciones, integraciones y necesidades específicas." },
  { value: "", title: "Necesito orientación", price: "A medida", copy: "No tengo claro el alcance todavía." },
];

const timelines = [
  { value: "Lo antes posible", title: "Lo antes posible", copy: "Quiero empezar cuanto antes." },
  { value: "Durante este mes", title: "Durante este mes", copy: "Tengo una ventana cercana." },
  { value: "Durante los próximos meses", title: "Próximos meses", copy: "Estoy planificando con margen." },
  { value: "Sin fecha concreta", title: "Sin fecha concreta", copy: "Primero quiero definir bien el proyecto." },
];

const steps = [
  { id: "type", label: "Proyecto" },
  { id: "goal", label: "Objetivo" },
  { id: "plan", label: "Alcance" },
  { id: "timeline", label: "Plazo" },
  { id: "contact", label: "Contacto" },
  { id: "details", label: "Resumen" },
];

export default function Quote() {
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [data, setData] = useState({
    projectType: "",
    goal: "",
    plan: params.get("plan") || "",
    budget: "",
    timeline: "",
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const current = steps[step];

  const update = (key, value) => setData((prev) => ({ ...prev, [key]: value }));

  const canContinue = useMemo(() => {
    if (current.id === "type") return Boolean(data.projectType);
    if (current.id === "goal") return Boolean(data.goal);
    if (current.id === "plan") return Boolean(data.plan || data.budget);
    if (current.id === "timeline") return Boolean(data.timeline);
    if (current.id === "contact") {
      return Boolean(data.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email));
    }
    if (current.id === "details") return Boolean(data.message.trim());
    return true;
  }, [current.id, data]);

  const next = () => {
    if (!canContinue) return;
    setError("");
    setStep((value) => Math.min(value + 1, steps.length - 1));
  };

  const back = () => {
    setError("");
    setStep((value) => Math.max(value - 1, 0));
  };

  async function submit() {
    if (!canContinue || status === "sending") return;

    setStatus("sending");
    setError("");

    const payload = {
      name: data.name.trim(),
      email: data.email.trim(),
      company: data.company.trim(),
      projectType: data.projectType,
      plan: data.plan,
      budget: data.budget.trim(),
      timeline: data.timeline,
      message: [
        `Objetivo principal: ${data.goal}`,
        "",
        "Descripción del proyecto:",
        data.message.trim(),
      ].join("\n"),
      website: "",
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || "No ha sido posible enviar la solicitud.");
      }

      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err.message || "No ha sido posible enviar la solicitud.");
    }
  }

  if (status === "sent") {
    return (
      <PageTransition>
        <section className="quote-success-page">
          <Reveal>
            <div className="quote-success-mark"><Check size={28} /></div>
            <Eyebrow>Solicitud recibida</Eyebrow>
            <h1>Perfecto. Ya tenemos <em>tu proyecto.</em></h1>
            <p>
              Hemos recibido la información correctamente. Revisaremos el alcance
              y te responderemos en la dirección de correo que nos has indicado.
            </p>
            <div className="quote-success-summary">
              <span>{data.projectType}</span>
              <span>{data.timeline}</span>
              <span>{data.email}</span>
            </div>
          </Reveal>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="quote-wizard">
        <div className="quote-wizard-top">
          <div>
            <Eyebrow>Solicitud de presupuesto</Eyebrow>
            <span className="quote-step-counter">
              {String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
            </span>
          </div>
          <div className="quote-progress" aria-label={`Paso ${step + 1} de ${steps.length}`}>
            {steps.map((item, index) => (
              <span key={item.id} className={index <= step ? "active" : ""} />
            ))}
          </div>
        </div>

        <div className="quote-wizard-layout">
          <main className="quote-wizard-main">
            <div className="quote-step-content" key={current.id}>
              {current.id === "type" && (
                <>
                  <span className="quote-step-kicker">01 · Qué quieres construir</span>
                  <h1>¿Qué tipo de <em>proyecto</em> tienes en mente?</h1>
                  <p className="quote-step-copy">No hace falta que conozcas la parte técnica. Elige la opción que más se acerque a tu idea.</p>
                  <div className="quote-choice-grid">
                    {projectTypes.map((item) => (
                      <button type="button" key={item.value} className={`quote-choice ${data.projectType === item.value ? "selected" : ""}`} onClick={() => update("projectType", item.value)}>
                        <span><strong>{item.title}</strong><small>{item.copy}</small></span>
                        <ChevronRight size={18} />
                      </button>
                    ))}
                  </div>
                </>
              )}

              {current.id === "goal" && (
                <>
                  <span className="quote-step-kicker">02 · Qué quieres conseguir</span>
                  <h1>¿Cuál es el <em>objetivo</em> principal?</h1>
                  <p className="quote-step-copy">Esto nos ayuda a entender qué debería hacer tu web por ti, no solo cómo debería verse.</p>
                  <div className="quote-choice-grid quote-choice-grid-compact">
                    {goals.map((goal) => (
                      <button type="button" key={goal} className={`quote-choice ${data.goal === goal ? "selected" : ""}`} onClick={() => update("goal", goal)}>
                        <span><strong>{goal}</strong></span>
                        <ChevronRight size={18} />
                      </button>
                    ))}
                  </div>
                </>
              )}

              {current.id === "plan" && (
                <>
                  <span className="quote-step-kicker">03 · Alcance y referencia</span>
                  <h1>¿Qué nivel de <em>proyecto</em> estás imaginando?</h1>
                  <p className="quote-step-copy">Los importes son orientativos. El precio final se define después de revisar el alcance real.</p>
                  <div className="quote-plan-grid">
                    {plans.map((item) => (
                      <button type="button" key={item.title} className={`quote-plan ${data.plan === item.value && (item.value || !data.plan) ? "selected" : ""}`} onClick={() => update("plan", item.value)}>
                        <div><strong>{item.title}</strong><span>{item.price}</span></div>
                        <small>{item.copy}</small>
                        {data.plan === item.value && <CheckCircle2 size={19} />}
                      </button>
                    ))}
                  </div>
                  <label className="quote-inline-field">
                    <span>¿Tienes otro presupuesto en mente? <small>Opcional</small></span>
                    <input value={data.budget} onChange={(event) => update("budget", event.target.value)} placeholder="Ej. 1.200 €" inputMode="decimal" />
                  </label>
                </>
              )}

              {current.id === "timeline" && (
                <>
                  <span className="quote-step-kicker">04 · Cuándo te gustaría empezar</span>
                  <h1>¿Qué <em>plazo</em> tienes?</h1>
                  <p className="quote-step-copy">No necesitas una fecha exacta. Una referencia nos basta para entender el ritmo del proyecto.</p>
                  <div className="quote-choice-grid quote-choice-grid-compact">
                    {timelines.map((item) => (
                      <button type="button" key={item.value} className={`quote-choice ${data.timeline === item.value ? "selected" : ""}`} onClick={() => update("timeline", item.value)}>
                        <span><strong>{item.title}</strong><small>{item.copy}</small></span>
                        <ChevronRight size={18} />
                      </button>
                    ))}
                  </div>
                </>
              )}

              {current.id === "contact" && (
                <>
                  <span className="quote-step-kicker">05 · Cómo podemos contactarte</span>
                  <h1>¿Dónde te <em>respondemos?</em></h1>
                  <p className="quote-step-copy">Usaremos estos datos únicamente para revisar y responder tu solicitud.</p>
                  <div className="quote-fields-grid">
                    <label><span>Nombre <b>*</b></span><input value={data.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" placeholder="Tu nombre" /></label>
                    <label><span>Correo electrónico <b>*</b></span><input type="email" value={data.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" placeholder="tu@email.com" /></label>
                    <label className="full"><span>Empresa o proyecto <small>Opcional</small></span><input value={data.company} onChange={(e) => update("company", e.target.value)} autoComplete="organization" placeholder="Nombre de tu empresa o proyecto" /></label>
                  </div>
                  <div className="quote-trust"><LockKeyhole size={16} /><span>Tus datos no se publican. Solo los utilizaremos para gestionar esta solicitud.</span></div>
                </>
              )}

              {current.id === "details" && (
                <>
                  <span className="quote-step-kicker">06 · Cuéntanos la idea</span>
                  <h1>Ahora sí: <em>cuéntanoslo.</em></h1>
                  <p className="quote-step-copy">Explícanos qué necesitas, qué quieres conseguir y cualquier detalle que pueda ayudarnos a entender el proyecto.</p>
                  <label className="quote-message-field">
                    <span>Tu proyecto <b>*</b></span>
                    <textarea value={data.message} onChange={(e) => update("message", e.target.value)} maxLength={6000} placeholder="Por ejemplo: necesitamos una web para presentar nuestros servicios, recibir solicitudes y que se vea perfectamente en móvil..." />
                    <small>{data.message.length} / 6000</small>
                  </label>

                  <div className="quote-final-summary">
                    <div><span>Proyecto</span><strong>{data.projectType}</strong></div>
                    <div><span>Objetivo</span><strong>{data.goal}</strong></div>
                    <div><span>Plazo</span><strong>{data.timeline}</strong></div>
                    <div><span>Contacto</span><strong>{data.email}</strong></div>
                  </div>

                  {status === "error" && <div className="form-error" role="alert">{error}</div>}
                </>
              )}
            </div>

            <div className="quote-wizard-actions">
              <button type="button" className="quote-back" onClick={back} disabled={step === 0}>
                <ArrowLeft size={17} /> Atrás
              </button>
              {step < steps.length - 1 ? (
                <button type="button" className="action quote-next" onClick={next} disabled={!canContinue}>
                  Continuar <ArrowRight size={17} />
                </button>
              ) : (
                <button type="button" className="action quote-next" onClick={submit} disabled={!canContinue || status === "sending"}>
                  {status === "sending" ? <>Enviando <LoaderCircle className="spin" size={17} /></> : <>Enviar solicitud <ArrowRight size={17} /></>}
                </button>
              )}
            </div>
          </main>

          <aside className="quote-wizard-summary">
            <div className="quote-summary-head">
              <Sparkles size={16} />
              <span>Tu proyecto</span>
            </div>
            <div className="quote-summary-project">
              <small>Hasta ahora has elegido</small>
              <strong>{data.projectType || "Tu próxima web"}</strong>
              <p>{data.goal || "Definiremos el objetivo juntos."}</p>
            </div>
            <div className="quote-summary-list">
              <div><span>Alcance</span><strong>{plans.find((p) => p.value === data.plan)?.title || "Por definir"}</strong></div>
              <div><span>Plazo</span><strong>{data.timeline || "Por definir"}</strong></div>
              <div><span>Contacto</span><strong>{data.email || "Pendiente"}</strong></div>
            </div>
            <div className="quote-summary-note">
              <Check size={14} />
              <span>Sin compromiso. Primero entendemos el proyecto; después hablamos de presupuesto.</span>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
