import { Check, GraduationCap } from "lucide-react";

// Dibujo decorativo con aspecto de QR: no contiene ningún dato que se pueda leer.
const size = 21;
const finder = (x, y) => [[0, 0], [size - 7, 0], [0, size - 7]].some(([a, b]) => x >= a - 1 && x <= a + 7 && y >= b - 1 && y <= b + 7);
const modules = [];
for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!finder(x, y) && (x * 7 + y * 13 + x * y * 3 + (x ^ y)) % 5 < 2) modules.push(`M${x} ${y}h1v1h-1z`);

export default function AttendanceDemo() {
  return <div className="attendance-demo" role="img" aria-label="Ilustración: se escanea un código QR y la asistencia de la clase se marca en la lista">
    <div className="attendance-qr">
      <svg viewBox="-1 -1 23 23" shapeRendering="crispEdges"><path d={modules.join("")}/>{[[0, 0], [14, 0], [0, 14]].map(([x, y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><path d="M0 0h7v7h-7zM1 1v5h5v-5z" fillRule="evenodd"/><path d="M2 2h3v3h-3z"/></g>)}</svg>
      <i/>
    </div>
    <div className="attendance-list">
      <b><GraduationCap size={20}/>Asistencia de hoy</b>
      {[1, 2, 3, 4].map(n => <span key={n} style={{ "--n": n }}>Estudiante {n}<i><Check size={15}/></i></span>)}
    </div>
  </div>;
}
