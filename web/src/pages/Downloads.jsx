import { Download, PackageOpen, ShieldCheck } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { Eyebrow, Reveal } from "../components/ui";
import { downloads } from "../data/catalog";
const icons = [Download, PackageOpen, ShieldCheck];
export default function Downloads() { return <PageTransition className="downloads-page"><section className="page-hero compact"><Reveal><Eyebrow>Centro de descargas</Eyebrow><h1>Todo lo útil.<br /><em>En un solo lugar.</em></h1><p>Versiones oficiales, notas y recursos del ecosistema PandaTech.</p></Reveal></section><section className="download-grid">{downloads.map(({ name, version, status, copy, link }, i) => { const Icon = icons[i]; return <Reveal key={name} delay={i * .1}><article className={`download-card ${name === "PandaOS" ? "featured-download" : ""}`}><Icon /><span className="download-status">{status}</span><h2>{name}</h2><small>{version}</small><p>{copy}</p>{link ? <a href={link} target="_blank" rel="noreferrer">Descargar <Download size={15} /></a> : <button disabled>Próximamente</button>}</article></Reveal>})}</section></PageTransition>; }
