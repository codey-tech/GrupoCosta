/**
 * A pegada feita de pontos, e para onde cada ponto vai.
 *
 * Calculado uma vez, no servidor, com semente fixa: o HTML sai igual em todo
 * build e a hidratação não diverge. Coordenadas num quadrado de 1000×1000;
 * o componente converte em porcentagem da caixa.
 *
 * `dx`/`dy` são o deslocamento até o destino, em PORCENTAGEM DO PRÓPRIO
 * PONTO (é o que xPercent/yPercent do GSAP esperam). Assim a dispersão
 * acompanha o tamanho da caixa sem medir nada no cliente.
 */

function semente(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Almofada (elipse larga, um pouco achatada embaixo) e quatro dedos.
const FORMAS = [
  { cx: 500, cy: 650, rx: 205, ry: 165 },
  { cx: 268, cy: 400, rx: 72, ry: 96, rot: -0.38 },
  { cx: 420, cy: 270, rx: 78, ry: 102, rot: -0.12 },
  { cx: 580, cy: 270, rx: 78, ry: 102, rot: 0.12 },
  { cx: 732, cy: 400, rx: 72, ry: 96, rot: 0.38 },
];

function dentro(x, y) {
  return FORMAS.some(({ cx, cy, rx, ry, rot = 0 }) => {
    const c = Math.cos(-rot);
    const s = Math.sin(-rot);
    const px = (x - cx) * c - (y - cy) * s;
    const py = (x - cx) * s + (y - cy) * c;
    return (px * px) / (rx * rx) + (py * py) / (ry * ry) <= 1;
  });
}

export function gerarPontos() {
  const r = semente(4);
  const passo = 40;
  const pontos = [];
  for (let gy = 150; gy < 850; gy += passo) {
    for (let gx = 160; gx < 860; gx += passo) {
      const x = gx + (r() - 0.5) * passo * 0.7;
      const y = gy + (r() - 0.5) * passo * 0.7;
      if (!dentro(x, y)) continue;
      const tam = 15 + r() * 10; // diâmetro, em unidades de 1000
      // Destino: espalhado por uma área bem maior que a caixa, mais para
      // cima — as lembranças sobem.
      const tx = -350 + r() * 1700;
      const ty = -450 + r() * 1500;
      pontos.push({
        x: +(x / 10).toFixed(2),
        y: +(y / 10).toFixed(2),
        t: +(tam / 10).toFixed(2),
        dx: Math.round(((tx - x) / tam) * 100),
        dy: Math.round(((ty - y) / tam) * 100),
        // Ao chegar, cada lembrança fica de um tamanho e de um brilho.
        e: +(0.35 + r() * 0.75).toFixed(2),
        o: +(0.35 + r() * 0.65).toFixed(2),
      });
    }
  }
  return pontos;
}
