import { MAPA_CIDADES } from "./content";
import s from "./plano.module.css";

/**
 * Mapa esquemático da área de abrangência: as cidades nas posições reais
 * (latitude/longitude em content.js), ligadas a Taquari, a sede. Não é um
 * mapa de ruas — é para enxergar o alcance da rede de relance.
 *
 * Componente de servidor: o SVG sai pronto. As rotas se desenham com a
 * rolagem pelo GSAP da casca (`[data-rota]`).
 */

// Recorte geográfico e projeção simples (equiretangular corrigida pela
// latitude média — nessa escala, de ~130 km, a distorção não aparece).
const LON = [-52.3, -51.1];
const LAT = [-30.1, -29.38];
const W = 600;
const H = Math.round(
  (W * (LAT[1] - LAT[0])) /
    ((LON[1] - LON[0]) * Math.cos((29.74 * Math.PI) / 180)),
);

const px = (c) => ({
  x: ((c.lon - LON[0]) / (LON[1] - LON[0])) * W,
  y: ((LAT[1] - c.lat) / (LAT[1] - LAT[0])) * H,
});

export default function Mapa() {
  const sede = MAPA_CIDADES.find((c) => c.sede);
  const o = px(sede);

  return (
    <svg
      className={s.mapa}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Área de abrangência a partir de Taquari: ${MAPA_CIDADES.filter(
        (c) => !c.sede,
      )
        .map((c) => c.nome)
        .join(", ")}.`}
    >
      {/* Rotas: curvas de Taquari até cada cidade. */}
      {MAPA_CIDADES.filter((c) => !c.sede).map((c) => {
        const p = px(c);
        // Ponto de controle deslocado para o lado: a rota faz um arco.
        const mx = (o.x + p.x) / 2 - (p.y - o.y) * 0.18;
        const my = (o.y + p.y) / 2 + (p.x - o.x) * 0.18;
        return (
          <path
            key={c.nome}
            data-rota
            pathLength="1"
            d={`M${o.x},${o.y} Q${mx},${my} ${p.x},${p.y}`}
            className={s.rota}
          />
        );
      })}

      {MAPA_CIDADES.map((c) => {
        const p = px(c);
        const lado = c.rotulo || (p.x < o.x ? "esquerda" : "direita");
        const dx = lado.includes("esquerda") ? -12 : 12;
        const dy = lado.includes("abaixo") ? 18 : 4;
        return (
          <g key={c.nome} data-cidade className={c.sede ? s.sede : s.cidade}>
            {c.sede && (
              <circle cx={p.x} cy={p.y} r="16" className={s.sedeAura} />
            )}
            <circle cx={p.x} cy={p.y} r={c.sede ? 7 : 4.5} />
            <text
              x={p.x + dx}
              y={p.y + dy}
              textAnchor={dx < 0 ? "end" : "start"}
            >
              {c.nome}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
