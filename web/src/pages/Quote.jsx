import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  LoaderCircle,
} from "lucide-react";
import { useSearchParams } from "react-router";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";

const types = [
  "Web corporativa",
  "Landing page",
  "Tienda online",
  "Portfolio",
  "Blog / contenido",
  "Aplicación web",
  "Sistema personalizado",
  "Otro",
];

export default function Quote() {
  const [params] = useSearchParams();
  const [plan, setPlan] = useState(params.get("plan") || "");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();

    setStatus("sending");
    setError("");

    // Guardamos la referencia al formulario antes del await.
    // event.currentTarget puede dejar de estar disponible después de una operación async.
    const formElement = event.currentTarget;

    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "No ha sido posible enviar la solicitud."
        );
      }

      setStatus("sent");

      // Ahora usamos la referencia guardada antes del await.
      formElement.reset();
      setPlan("");
    } catch (err) {
      setStatus("error");
      setError(
        err.message || "No ha sido posible enviar la solicitud."
      );
    }
  }

  return (
    <PageTransition>
      <section className="page-hero quote-heading">
        <Reveal>
          <Eyebrow>Solicitud privada</Eyebrow>

          <h1>
            Cuéntanos qué quieres <em>construir.</em>
          </h1>

          <p>
            Completa el formulario y recibiremos tu solicitud de forma
            privada. Tu dirección de correo no se mostrará públicamente.
          </p>
        </Reveal>
      </section>

      <section className="quote-layout">
        <Reveal>
          <form className="quote-form" onSubmit={submit}>
            <div className="form-grid">
              <label>
                Nombre *
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Tu nombre"
                />
              </label>

              <label>
                Correo electrónico *
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="tu@email.com"
                />
              </label>

              <label>
                Empresa / proyecto
                <input
                  name="company"
                  autoComplete="organization"
                  placeholder="Nombre del proyecto"
                />
              </label>

              <label>
                Tipo de proyecto *
                <select required name="projectType" defaultValue="">
                  <option value="" disabled>
                    Selecciona una opción
                  </option>

                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Plan de referencia
                <select
                  name="plan"
                  value={plan}
                  onChange={(event) => setPlan(event.target.value)}
                >
                  <option value="">Quiero orientación</option>
                  <option value="starter">
                    Starter · 499 €
                  </option>
                  <option value="business">
                    Business · 899 €
                  </option>
                  <option value="custom">
                    Custom · desde 1.499 €
                  </option>
                </select>
              </label>

              <label>
                Presupuesto aproximado
                <input
                  name="budget"
                  placeholder="Ej. 1.000 €"
                />
              </label>

              <label>
                Plazo deseado
                <input
                  name="timeline"
                  placeholder="Ej. Durante octubre"
                />
              </label>

              <label className="full">
                Cuéntanos sobre tu proyecto *
                <textarea
                  required
                  rows="8"
                  name="message"
                  placeholder="Qué necesitas, qué quieres conseguir y cualquier detalle que pueda ayudarnos a entender el proyecto."
                />
              </label>

              {/* Honeypot anti-spam */}
              <input
                className="form-trap"
                name="website"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />
            </div>

            <button
              className="action"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  Enviando
                  <LoaderCircle className="spin" size={16} />
                </>
              ) : (
                <>
                  Enviar solicitud
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            <p className="form-privacy">
              <LockKeyhole />
              Tus datos se utilizan únicamente para gestionar esta
              solicitud y preparar una propuesta. La dirección de correo
              no se publica.
            </p>

            {status === "sent" && (
              <div className="form-success">
                <CheckCircle2 />

                <div>
                  <strong>
                    Solicitud enviada correctamente.
                  </strong>

                  <span>
                    Hemos recibido la información. Te responderemos
                    utilizando la dirección de correo indicada.
                  </span>
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
          </form>
        </Reveal>

        <Reveal delay={0.12}>
          <aside className="quote-aside">
            <Eyebrow>Qué ocurre después</Eyebrow>

            <ol>
              <li>
                <b>01</b>

                <div>
                  <strong>Revisamos tu solicitud</strong>

                  <p>
                    Analizamos alcance, objetivos y funcionalidades.
                  </p>
                </div>
              </li>

              <li>
                <b>02</b>

                <div>
                  <strong>Te respondemos</strong>

                  <p>
                    Si necesitamos información adicional, te la
                    solicitaremos por correo.
                  </p>
                </div>
              </li>

              <li>
                <b>03</b>

                <div>
                  <strong>Definimos el proyecto</strong>

                  <p>
                    Acordamos alcance, tiempos y presupuesto antes de
                    comenzar.
                  </p>
                </div>
              </li>
            </ol>
          </aside>
        </Reveal>
      </section>
    </PageTransition>
  );
}