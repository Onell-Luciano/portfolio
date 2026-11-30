import type { CSSProperties } from "react";
import type { MotifDiscipline as Motif } from "@/data/portfolio";

/*
   Quatre motifs génératifs, un par discipline, de densité comparable :
   aucun ne pèse visuellement plus qu'un autre. Tracés une fois, au chargement
   du module (déterministes : identiques au serveur et au client).
*/

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/* IA — un petit réseau de neurones, couches entièrement connectées */
const COUCHES = [3, 5, 5, 2].map((n, c) => {
  const x = 60 + c * 95;
  return Array.from({ length: n }, (_, k) => ({ x, y: 200 + (k - (n - 1) / 2) * 62 }));
});
const SYNAPSES = COUCHES.slice(0, -1).flatMap((couche, c) =>
  couche.flatMap((a) => COUCHES[c + 1].map((b) => `M${a.x} ${a.y}L${b.x} ${b.y}`)),
);

/* Data — histogramme, courbe de tendance et nuage de points */
const HAUTEURS = [62, 90, 74, 128, 104, 150, 136, 182, 160, 214, 196, 238, 226, 262];
const BARRES = HAUTEURS.map((h, k) => ({ x: 42 + k * 24, h }));
const TENDANCE = BARRES.map((b, k) => `${k ? "L" : "M"}${b.x + 7} ${330 - b.h - 18}`).join("");
const NUAGE = Array.from({ length: 18 }, (_, k) => ({
  x: 48 + ((k * 73) % 310),
  y: 70 + ((k * 47) % 120),
}));

/* Full-Stack — pile d'architecture isométrique : interface, API, services, données */
const ETAGES = [0, 1, 2, 3].map((k) => 96 + k * 66);
const losange = (y: number) => `M200 ${y - 44}L330 ${y}L200 ${y + 44}L70 ${y}Z`;
const BLOCS = [
  [150, 96],
  [200, 72],
  [250, 96],
  [200, 120],
];

/* SIG — courbes de niveau autour d'un sommet */
const COURBES = Array.from({ length: 10 }, (_, k) => {
  const r0 = 16 + k * 17;
  const pts = Array.from({ length: 72 }, (_, p) => {
    const a = (p / 72) * Math.PI * 2;
    const r = r0 * (1 + 0.13 * Math.sin(3 * a + k * 0.55) + 0.07 * Math.sin(5 * a - k * 0.9));
    return `${(205 + Math.cos(a) * r).toFixed(1)} ${(198 + Math.sin(a) * r * 0.86).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
});

export function MotifDiscipline({ motif, className }: { motif: Motif; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      {motif === "neurones" && (
        <g strokeWidth={0.9}>
          {SYNAPSES.map((d, k) => (
            <path key={d} d={d} className="motif-trace" style={i(k)} strokeOpacity={0.55} />
          ))}
          {COUCHES.flat().map((n, k) => (
            <g key={`${n.x}-${n.y}`}>
              <circle cx={n.x} cy={n.y} r={9} fill="var(--bn-fond, #0c0b0a)" strokeWidth={1.2} />
              <circle cx={n.x} cy={n.y} r={3.5} fill="currentColor" stroke="none" className={k % 3 === 0 ? "motif-pulse" : ""} style={i(k)} />
            </g>
          ))}
        </g>
      )}

      {motif === "donnees" && (
        <g strokeWidth={1}>
          <path d="M30 330H380M30 330V40" strokeOpacity={0.6} />
          {[90, 160, 230, 300].map((y) => (
            <path key={y} d={`M30 ${y}H380`} strokeOpacity={0.15} strokeDasharray="2 6" />
          ))}
          {BARRES.map((b, k) => (
            <rect key={b.x} x={b.x} y={330 - b.h} width={14} height={b.h} className="motif-trace" style={i(k)} strokeOpacity={0.7} />
          ))}
          <path d={TENDANCE} strokeWidth={1.6} className="motif-trace" style={i(6)} />
          {NUAGE.map((p, k) => (
            <circle key={k} cx={p.x} cy={p.y} r={2.4} fill="currentColor" stroke="none" className={k % 4 === 0 ? "motif-pulse" : ""} style={i(k)} />
          ))}
        </g>
      )}

      {motif === "pile" && (
        <g strokeWidth={1}>
          {ETAGES.map((y, k) => (
            <g key={y}>
              <path d={`M70 ${y}V${y + 12}L200 ${y + 56}L330 ${y + 12}V${y}`} strokeOpacity={0.35} />
              <path d={losange(y)} className="motif-trace" style={i(k * 4)} fill="var(--bn-fond, #0c0b0a)" />
            </g>
          ))}
          {BLOCS.map(([x, y], k) => (
            <path
              key={k}
              d={`M${x} ${y - 10}L${x + 22} ${y}L${x} ${y + 10}L${x - 22} ${y}Z`}
              fill="currentColor"
              fillOpacity={0.35}
              className="motif-pulse"
              style={i(k)}
            />
          ))}
          {[110, 200, 290].map((x) => (
            <path key={x} d={`M${x} 40V24`} strokeOpacity={0.5} strokeDasharray="2 4" />
          ))}
          <path d="M160 22l-14 10 14 10M240 22l14 10-14 10M210 18l-20 28" strokeWidth={1.4} />
        </g>
      )}

      {motif === "relief" && (
        <g strokeWidth={0.9}>
          {COURBES.map((d, k) => (
            <path key={k} d={d} className="motif-trace" style={i(k * 2)} strokeOpacity={k % 5 === 4 ? 0.95 : 0.5} strokeWidth={k % 5 === 4 ? 1.4 : 0.9} />
          ))}
          <path d="M20 198H390M205 20V380" strokeOpacity={0.15} strokeDasharray="2 6" />
          <circle cx={205} cy={198} r={4} fill="currentColor" stroke="none" />
          <circle cx={205} cy={198} r={12} className="motif-pulse" />
        </g>
      )}
    </svg>
  );
}
