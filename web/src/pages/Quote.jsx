import { useEffect, useMemo, useState } from "react";
import { useSoftMotion } from "../motion";
import FeatureIcon from "../components/FeatureIcon";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import {
  ArrowLeft, ArrowRight, BriefcaseBusiness, Check, CheckCircle2, ChevronDown, ChevronRight, X,
  Clock3, Code2, Compass, Globe2, Layers3, LoaderCircle, LockKeyhole, ShoppingCart, Sparkles,
} from "lucide-react";
import { plans as catalogPlans } from "../data/catalog";
import PageTransition from "../components/PageTransition";
import Turnstile from "../components/Turnstile";
import PandaMark from "../components/PandaMark";
import { Eyebrow } from "../components/ui";

const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

const projectTypes = [
  { value: "Web corporativa", title: "Web corporativa", copy: "Una presencia profesional para tu negocio.", icon: BriefcaseBusiness },
  { value: "Landing page", title: "Landing page", copy: "Una página enfocada en una campaña o servicio.", icon: Layers3 },
  { value: "Tienda online", title: "Tienda online", copy: "Catálogo, pedidos y una experiencia de compra.", icon: ShoppingCart },
  { value: "Portfolio", title: "Portfolio", copy: "Una presentación clara de tu trabajo.", icon: Globe2 },
  { value: "Aplicación web", title: "Aplicación web", copy: "Usuarios, datos y funcionalidades propias.", icon: Code2 },
  { value: "Sistema personalizado", title: "Sistema a medida", copy: "Una herramienta creada alrededor de tu proceso.", icon: Sparkles },
  { value: "Otro", title: "Necesito orientación", copy: "Cuéntanos la idea y te ayudamos a definirla.", icon: Compass },
];

const goals = [
  { title: "Presentar mi negocio", icon: BriefcaseBusiness },
  { title: "Conseguir clientes", icon: Globe2 },
  { title: "Vender online", icon: ShoppingCart },
  { title: "Automatizar procesos", icon: Code2 },
  { title: "Gestionar usuarios o datos", icon: Layers3 },
  { title: "Crear una herramienta propia", icon: Sparkles },
];
const plans = [
  ...catalogPlans.map(plan => ({ value: plan.id, title: plan.name, plan })),
  { value: "orientation", title: "Necesito orientación", copy: "Definiremos el alcance contigo." },
];
const timelines = [
  { value: "Lo antes posible", title: "Lo antes posible", copy: "Me gustaría empezar pronto." },
  { value: "Durante este mes", title: "Durante este mes", copy: "Tengo una ventana cercana." },
  { value: "Durante los próximos meses", title: "Próximos meses", copy: "Estoy planificando con margen." },
  { value: "Sin fecha concreta", title: "Sin fecha concreta", copy: "Primero quiero definir el proyecto." },
];
const steps = [
  { id: "type", label: "Proyecto" }, { id: "goal", label: "Objetivo" },
  { id: "plan", label: "Alcance" }, { id: "timeline", label: "Plazo" },
  { id: "contact", label: "Contacto" }, { id: "details", label: "Resumen" },
];

function estimate(plan) {
  if (!plan) return "Pendiente";
  if (plan.value === "orientation") return "A definir contigo";
  const amount = plan.plan.eur.toLocaleString("es-ES") + " €";
  return plan.plan.from ? "Desde " + amount : amount;
}

function SummaryContent({ data, selectedPlan, step }) {
  const project = data.projectType || "Tipo de proyecto pendiente";
  const features = selectedPlan?.plan?.features?.slice(0, 3) || [];
  return <>
    <div className="quote-summary-overview">
      <span className="quote-summary-orb"><Sparkles size={16}/></span>
      <span><small>CONFIGURACIÓN ACTUAL</small><strong>{project}</strong></span>
    </div>
    <dl className="quote-summary-list">
      <div><dt>Objetivo</dt><dd>{data.goal || "Pendiente"}</dd></div>
      <div><dt>Alcance</dt><dd>{selectedPlan?.title || "Pendiente"}</dd></div>
      <div><dt>Plazo</dt><dd>{data.timeline || "Pendiente"}</dd></div>
      <div><dt>Contacto</dt><dd>{data.email || "Pendiente"}</dd></div>
    </dl>
    <section className="quote-summary-features" aria-label="Funcionalidades de referencia">
      <div className="quote-summary-section-label">Incluido como referencia</div>
      {features.length ? <ul>{features.map(feature => <li key={feature}><FeatureIcon name={feature} size={18}/>{feature}</li>)}</ul> : <p>Selecciona un alcance para ver una referencia.</p>}
    </section>
    <div className="quote-summary-price">
      <span>Referencia de precio</span>
      <strong>{estimate(selectedPlan)}</strong>
      <small>{selectedPlan?.plan ? "IVA no incluido · Orientativo, alcance por confirmar" : "Se definirá según los requisitos"}</small>
    </div>
    {data.budget && <div className="quote-summary-budget"><span>Presupuesto indicado</span><strong>{data.budget}</strong></div>}
    <div className="quote-summary-note"><LockKeyhole size={15}/><span>La propuesta final se confirma contigo antes de iniciar el proyecto.</span></div>
    <span className="quote-summary-stage">{steps[step].label} · paso {step + 1} de {steps.length}</span>
  </>;
}

function ChoiceCard({ item, selected, onClick, index, reduceMotion }) {
  const Icon = item.icon;
  return <m.button
    type="button" className={`quote-choice ${selected ? "selected" : ""}`} aria-pressed={selected}
    onClick={onClick} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: .985 }}
    transition={{ duration: .15 }}
  >
    <span className="quote-choice-icon"><Icon size={19}/></span>
    <span className="quote-choice-copy"><strong>{item.title}</strong>{item.copy && <small>{item.copy}</small>}</span>
    <span className="quote-choice-indicator">{selected ? <Check size={15}/> : <ChevronRight size={16}/>}</span>
  </m.button>;
}

export default function Quote() {
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const initialPlan = params.get("plan") || "";
  const validPlan = plans.some(plan => plan.value === initialPlan) ? initialPlan : "";
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [website, setWebsite] = useState("");
  const [humanToken, setHumanToken] = useState("");
  const [humanAttempt, setHumanAttempt] = useState(0);
  const reduceMotion = useSoftMotion();
  const [data, setData] = useState({
    projectType: "", goal: "", plan: validPlan, budget: "", timeline: "",
    name: "", email: "", company: "", message: "", consent: false,
  });
  const current = steps[step];
  const selectedPlan = useMemo(() => plans.find(plan => plan.value === data.plan), [data.plan]);
  const update = (key, value) => setData(previous => ({ ...previous, [key]: value }));
  const hasUnsavedProgress = Boolean(
    data.projectType || data.goal || data.budget.trim() || data.timeline || data.name.trim() ||
    data.email.trim() || data.company.trim() || data.message.trim() || data.consent || (data.plan && data.plan !== validPlan),
  );

  function closeConfigurator() {
    if (status !== "sent" && hasUnsavedProgress && !window.confirm("¿Quieres cerrar el configurador y descartar las respuestas introducidas?")) return;
    if (location.key === "default") navigate("/", { replace: true });
    else navigate(-1);
  }

  const canContinue = useMemo(() => {
    if (current.id === "type") return Boolean(data.projectType);
    if (current.id === "goal") return Boolean(data.goal);
    if (current.id === "plan") return Boolean(data.plan || data.budget.trim());
    if (current.id === "timeline") return Boolean(data.timeline);
    if (current.id === "contact") return Boolean(data.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()));
    return Boolean(data.message.trim() && data.consent && (!turnstileSiteKey || humanToken));
  }, [current.id, data, humanToken]);

  useEffect(() => {
    if (!step) return;
    document.querySelector(".quote-config-main")?.scrollIntoView({ behavior: "instant", block: "start" });
    const timeout = window.setTimeout(() => document.querySelector(".quote-step-content h2")?.focus({ preventScroll: true }), reduceMotion ? 0 : 200);
    return () => window.clearTimeout(timeout);
  }, [step, reduceMotion]);

  function next() {
    if (!canContinue) return;
    setError("");
    setStep(previous => Math.min(previous + 1, steps.length - 1));
  }
  function back() {
    setError("");
    setStep(previous => Math.max(previous - 1, 0));
  }

  async function submit() {
    if (!canContinue || status === "sending") return;
    setStatus("sending");
    setError("");
    const payload = {
      name: data.name.trim(), email: data.email.trim(), company: data.company.trim(),
      projectType: data.projectType, plan: data.plan === "orientation" ? "" : data.plan,
      budget: data.budget.trim(), timeline: data.timeline,
      message: ["Objetivo principal: " + data.goal, "", "Descripción del proyecto:", data.message.trim()].join("\n"),
      website, consent: data.consent, turnstileToken: humanToken,
    };
    try {
      const response = await fetch("/api/quote", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "No ha sido posible enviar la solicitud.");
      setStatus("sent");
    } catch (requestError) {
      setStatus("error");
      setHumanAttempt(previous => previous + 1); // Cada token de Turnstile sirve una sola vez.
      setError(requestError.message || "No ha sido posible enviar la solicitud.");
    }
  }

  if (status === "sent") return <PageTransition><section className="quote-configurator quote-success-experience">
    <header className="quote-config-header">
      <button type="button" className="quote-config-brand" onClick={closeConfigurator} aria-label="PandaTech, volver a la página anterior"><PandaMark size={36}/><span>PandaTech</span></button>
      <div className="quote-config-title"><Eyebrow>PROJECT BUILDER</Eyebrow><h1>Solicitud recibida</h1><p>Tu proyecto ya está en manos del equipo PandaTech.</p></div>
      <div className="quote-config-progress" aria-label="Paso 6 de 6"><span className="quote-progress-count">06 <i>/ 06</i></span><div className="quote-progress-track"><span className="quote-progress-fill quote-progress-complete"/></div><span className="quote-progress-label">Completado</span></div>
      <button type="button" className="quote-close" onClick={closeConfigurator} aria-label="Cerrar configurador" title="Cerrar"><X size={21}/></button>
    </header>
    <section className="quote-success-page">
      <div className="quote-success-mark"><Check size={28}/></div><Eyebrow>Solicitud recibida</Eyebrow>
      <h2 tabIndex={-1}>Gracias. Ya tenemos <em>tu proyecto.</em></h2>
      <p>Recibimos tu solicitud correctamente. Revisaremos el alcance y responderemos al correo que indicaste.</p>
      <div className="quote-success-summary"><span>{data.projectType}</span><span>{data.timeline}</span><span>{data.email}</span></div>
      <button type="button" className="action" onClick={closeConfigurator}>Volver a PandaTech <ArrowRight size={17}/></button>
    </section>
  </section></PageTransition>;

  return <PageTransition>
    <section className="quote-configurator">
      <LazyMotion features={domAnimation}>
      <header className="quote-config-header">
        <button type="button" className="quote-config-brand" onClick={closeConfigurator} aria-label="PandaTech, volver a la página anterior"><PandaMark size={36}/><span>PandaTech</span></button>
        <div className="quote-config-title"><Eyebrow>PROJECT BUILDER</Eyebrow><h1>Configura tu proyecto</h1><p>Unas preguntas para entender qué necesitas.</p></div>
        <div className="quote-config-progress" aria-label={`Paso ${step + 1} de ${steps.length}`}>
          <span className="quote-progress-count">{String(step + 1).padStart(2, "0")} <i>/ {String(steps.length).padStart(2, "0")}</i></span>
          <div className="quote-progress-track"><m.span className="quote-progress-fill" initial={false} animate={{ scaleX: (step + 1) / steps.length }} transition={{ duration: reduceMotion ? 0 : .25, ease: [.22, .8, .25, 1] }}/></div>
          <span className="quote-progress-label">{current.label}</span>
        </div>
        <button type="button" className="quote-close" onClick={closeConfigurator} aria-label="Cerrar configurador" title="Cerrar"><X size={21}/></button>
      </header>

      <div className="quote-step-rail" aria-label="Pasos del configurador">
        {steps.map((item, index) => <span key={item.id} className={index === step ? "current" : index < step ? "complete" : ""} aria-current={index === step ? "step" : undefined}><i>{index < step ? <Check size={12}/> : String(index + 1).padStart(2, "0")}</i><span>{item.label}</span></span>)}
      </div>

      <div className="quote-config-layout">
        <div className="quote-config-main">
            <AnimatePresence mode="wait" initial={false}>
              <m.section key={current.id} className="quote-step-content" initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .17, ease: [.22, .8, .25, 1] }}>
                {current.id === "type" && <>
                  <span className="quote-step-kicker">01 / Tu punto de partida</span><h2 tabIndex={-1}>¿Qué quieres <em>construir?</em></h2>
                  <p className="quote-step-copy">Elige la opción más cercana. Afinaremos los detalles juntos.</p>
                  <div className="quote-choice-grid">{projectTypes.map((item, index) => <ChoiceCard key={item.value} item={item} index={index} selected={data.projectType === item.value} onClick={() => update("projectType", item.value)} reduceMotion={reduceMotion}/>)}</div>
                </>}
                {current.id === "goal" && <>
                  <span className="quote-step-kicker">02 / El propósito</span><h2 tabIndex={-1}>¿Qué quieres <em>conseguir?</em></h2>
                  <p className="quote-step-copy">Esto define qué debería resolver tu producto digital.</p>
                  <div className="quote-choice-grid quote-choice-grid-compact">{goals.map((goal, index) => <ChoiceCard key={goal.title} item={{ ...goal, copy: "" }} index={index} selected={data.goal === goal.title} onClick={() => update("goal", goal.title)} reduceMotion={reduceMotion}/>)}</div>
                </>}
                {current.id === "plan" && <>
                  <span className="quote-step-kicker">03 / El alcance</span><h2 tabIndex={-1}>¿Qué tamaño tiene <em>tu idea?</em></h2>
                  <p className="quote-step-copy">Elige una referencia. El precio final se confirma al definir el alcance.</p>
                  <div className="quote-plan-grid">{plans.map((item, index) => {
                    const Icon = item.plan ? [Layers3, Globe2, Code2][index] : Compass;
                    return <m.button key={item.value} type="button" className={`quote-plan ${data.plan === item.value ? "selected" : ""}`} aria-pressed={data.plan === item.value} onClick={() => update("plan", item.value)} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: .99 }} transition={{ duration: .15 }}>
                      <span className="quote-plan-icon"><Icon size={18}/></span>
                      <span className="quote-plan-copy"><strong>{item.title}</strong><small>{item.plan?.audience || item.copy}</small></span>
                      <span className="quote-plan-price">{item.plan ? (item.plan.from ? "Desde " : "") + item.plan.eur.toLocaleString("es-ES") + " €" : "Por definir"}{item.plan && <small>IVA no incluido</small>}</span>
                      <span className="quote-plan-check">{data.plan === item.value && <CheckCircle2 size={19}/>}</span>
                    </m.button>;
                  })}</div>
                  <label className="quote-inline-field"><span>¿Tienes otro presupuesto en mente? <small>Opcional</small></span><input value={data.budget} onChange={event => update("budget", event.target.value)} placeholder="Por ejemplo, 1.200 €" inputMode="decimal"/></label>
                </>}
                {current.id === "timeline" && <>
                  <span className="quote-step-kicker">04 / El momento</span><h2 tabIndex={-1}>¿Cuándo te gustaría <em>empezar?</em></h2>
                  <p className="quote-step-copy">No hace falta una fecha exacta. Esto nos ayuda a entender tu planificación.</p>
                  <div className="quote-choice-grid quote-choice-grid-compact">{timelines.map((item, index) => <ChoiceCard key={item.value} item={{ ...item, icon: Clock3 }} index={index} selected={data.timeline === item.value} onClick={() => update("timeline", item.value)} reduceMotion={reduceMotion}/>)}</div>
                </>}
                {current.id === "contact" && <>
                  <span className="quote-step-kicker">05 / El contacto</span><h2 tabIndex={-1}>¿Dónde te <em>respondemos?</em></h2>
                  <p className="quote-step-copy">Solo pedimos los datos necesarios para responder a esta solicitud.</p>
                  <div className="quote-fields-grid">
                    <label><span>Nombre <b>*</b></span><input required value={data.name} onChange={event => update("name", event.target.value)} autoComplete="name" placeholder="Tu nombre"/></label>
                    <label><span>Correo electrónico <b>*</b></span><input required type="email" value={data.email} onChange={event => update("email", event.target.value)} autoComplete="email" placeholder="tu@email.com"/></label>
                    <label className="full"><span>Empresa o proyecto <small>Opcional</small></span><input value={data.company} onChange={event => update("company", event.target.value)} autoComplete="organization" placeholder="Nombre del proyecto"/></label>
                  </div>
                  <div className="quote-trust"><LockKeyhole size={16}/><span>Usaremos tus datos para gestionar y responder a esta solicitud.</span></div>
                </>}
                {current.id === "details" && <>
                  <span className="quote-step-kicker">06 / Revisa y envía</span><h2 tabIndex={-1}>Un último detalle <em>sobre tu proyecto.</em></h2>
                  <p className="quote-step-copy">Cuéntanos cualquier requisito que pueda ayudarnos a preparar la propuesta.</p>
                  <label className="quote-message-field"><span>Información adicional <b>*</b></span><textarea required value={data.message} onChange={event => update("message", event.target.value)} maxLength={6000} placeholder="Describe las funciones, contenidos o integraciones que consideras importantes..."/><small>{data.message.length} / 6000</small></label>
                  <label className="privacy-check"><input type="checkbox" checked={data.consent} onChange={event => update("consent", event.target.checked)}/><span>He leído la <Link to="/legal#privacidad" target="_blank" rel="noopener">información de privacidad</Link> y acepto el uso de mis datos para gestionar esta solicitud.</span></label>
                  <div className="quote-trap" aria-hidden="true"><label>No rellenes este campo<input name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)}/></label></div>
                  {turnstileSiteKey && <Turnstile key={humanAttempt} siteKey={turnstileSiteKey} onToken={setHumanToken}/>}
                  {status === "error" && <div className="form-error" role="alert">{error}</div>}
                </>}
                <div className="quote-wizard-actions">
                  {step > 0 ? <button type="button" className="quote-back" onClick={back}><ArrowLeft size={17}/>Atrás</button> : <span className="quote-back-placeholder">Tu idea, paso a paso.</span>}
                  {step < steps.length - 1 ? <m.button type="button" className="action quote-next" onClick={next} disabled={!canContinue} whileHover={!reduceMotion && canContinue ? { y: -1 } : undefined} whileTap={!reduceMotion && canContinue ? { scale: .98 } : undefined}>Continuar <ArrowRight size={17}/></m.button> : <m.button type="button" className="action quote-next" onClick={submit} disabled={!canContinue || status === "sending"} whileHover={!reduceMotion && canContinue ? { y: -1 } : undefined} whileTap={!reduceMotion && canContinue ? { scale: .98 } : undefined}>{status === "sending" ? <>Enviando <LoaderCircle className="spin" size={17}/></> : <>Enviar solicitud <ArrowRight size={17}/></>}</m.button>}
                </div>
                <p className="quote-config-footnote">Sin compromiso · Revisión personalizada del alcance</p>
              </m.section>
            </AnimatePresence>
        </div>

        <aside className="quote-config-summary quote-summary-desktop" aria-label="Resumen del proyecto"><div className="quote-config-summary-title"><span>Tu configuración</span><span className="quote-summary-live"><i/>EN DIRECTO</span></div><SummaryContent data={data} selectedPlan={selectedPlan} step={step}/></aside>
        <details className="quote-config-summary-mobile"><summary><span className="quote-summary-mobile-avatar"><Sparkles size={15}/></span><span><small>RESUMEN DEL PROYECTO</small><strong>{data.projectType || "Tu próxima idea"}</strong></span><span className="quote-summary-mobile-toggle"><ChevronDown size={17}/></span></summary><div className="quote-config-summary-mobile-content"><SummaryContent data={data} selectedPlan={selectedPlan} step={step}/></div></details>
      </div>
      </LazyMotion>
    </section>
  </PageTransition>;
}
