import { useEffect, useRef, useState } from "react";

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile"));
    script.onerror = () => { script.remove(); reject(new Error("Turnstile")); };
    document.head.append(script);
  }).catch(error => { loading = undefined; throw error; });
  return loading;
}

// onToken debe ser estable (por ejemplo, un setState). Cambia "key" para pedir otro token.
export default function Turnstile({ siteKey, onToken }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let widget;
    let active = true;
    onToken("");
    loadTurnstile().then(turnstile => {
      if (!active) return;
      widget = turnstile.render(ref.current, {
        sitekey: siteKey, language: "es", theme: getComputedStyle(document.documentElement).colorScheme === "dark" ? "dark" : "light", size: "flexible",
        callback: token => { setFailed(false); onToken(token); },
        "expired-callback": () => onToken(""),
        "error-callback": () => { onToken(""); setFailed(true); return true; },
      });
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; if (widget !== undefined) window.turnstile?.remove(widget); };
  }, [siteKey, onToken]);
  return <div className="quote-human">
    <div ref={ref} />
    {failed && <p className="form-error" role="alert">No se ha podido cargar la comprobación de seguridad. Desactiva el bloqueador de anuncios para esta página o recárgala.</p>}
  </div>;
}
