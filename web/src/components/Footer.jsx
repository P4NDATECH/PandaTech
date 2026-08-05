import { Code2, PlayCircle, MessageCircle, ArrowUpRight } from "lucide-react";

const social = [["YouTube", "https://youtube.com/@panduchiz?si=ATxXaclmviy-RCNp", PlayCircle], ["GitHub", "https://github.com/P4NDATECH?tab=repositories", Code2], ["Discord", "https://discord.gg/k3tTM3Y7W", MessageCircle]];

export default function Footer() {
  return <footer className="footer"><div className="footer-main"><div><div className="footer-brand"><img src="/logo.png" alt="" /><span>Panda<span>Tech</span>.</span></div><p>Software preciso para una vida digital más fluida.</p></div><div className="footer-social">{social.map(([name, url, Icon]) => <a href={url} target="_blank" rel="noreferrer" key={name}><Icon size={16} /> {name}<ArrowUpRight size={13} /></a>)}</div></div><div className="footer-bottom"><span>© 2026 PandaTech. Todos los derechos reservados.</span><span>España · Construido para avanzar</span></div></footer>;
}
