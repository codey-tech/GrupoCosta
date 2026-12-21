"use client";

import { useEffect, useRef } from "react";
import { abertura as aberturaRef } from "./estado";

/**
 * A parede vazada.
 *
 * A recepção do Centro Clínico tem uma parede branca toda furada em
 * quadradinhos (está na foto `hero2`). Aqui ela vira a abertura da página: um
 * painel creme furado na frente da foto da recepção. Pelos furos se vê a
 * clínica; o ponteiro abre os furos em volta dele, como uma lanterna; e a
 * rolagem abre todos, do centro para fora, até a parede sumir e sobrar a foto.
 *
 * Canvas 2D, sem biblioteca: ~1.500 retângulos por quadro num único path.
 *
 * Duas camadas antes do JS:
 *  · um SVG com o mesmo padrão de furos, renderizado no servidor — sem ele, a
 *    foto apareceria inteira por um instante até o canvas pintar a parede;
 *  · o canvas, que substitui o SVG no primeiro quadro (`data-pronto`).
 *
 * A abertura (0..1) vem de `estado.js`, escrita pelo ScrollTrigger da casca.
 */

const CEL = 20; // lado da célula da grade, px CSS — igual ao padrão do SVG
const FURO = 0.48; // furo em repouso, fração da célula
const RAIO = 210; // alcance da lanterna do ponteiro, px

export default function ParedeVazada({ className = "" }) {
  const caixaRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const caixa = caixaRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!caixa || !ctx) return;

    const reduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Estado declarado antes das funções que o usam.
    let W = 0;
    let H = 0;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let raf = 0;
    let ativo = false;
    let visivel = true;
    let t = 0;
    let ultimo = performance.now();
    const ponteiro = { x: -9999, y: -9999, alvoX: -9999, alvoY: -9999, forca: 0, alvoForca: 0 };
    let tinta = null;

    function medir() {
      const r = caixa.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / CEL);
      rows = Math.ceil(H / CEL);
      // Creme com uma luz rasante vinda do alto, como a da sanca.
      tinta = ctx.createLinearGradient(0, 0, 0, H);
      tinta.addColorStop(0, "#fbf8f1");
      tinta.addColorStop(1, "#efe9dc");
    }

    const suave = (x) => x * x * (3 - 2 * x);

    function desenhar() {
      const abre = Math.min(Math.max(aberturaRef?.current ?? 0, 0), 1);
      ctx.clearRect(0, 0, W, H);
      if (abre >= 0.995) return; // parede toda aberta: só a foto

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = tinta;
      ctx.fillRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const maxD = Math.hypot(cx, cy);
      const furos = [];

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      for (let j = 0; j < rows; j++) {
        const y0 = j * CEL;
        for (let i = 0; i < cols; i++) {
          const x0 = i * CEL;
          const mx = x0 + CEL / 2;
          const my = y0 + CEL / 2;

          // Repouso + uma luz que passa devagar na diagonal (o painel
          // respira mesmo sem ponteiro — e é o que o celular vê).
          const onda = Math.sin((mx + my) * 0.006 - t * 0.9);
          let f = FURO + 0.05 * Math.max(onda, 0) ** 3;

          // Lanterna do ponteiro.
          if (ponteiro.forca > 0.01) {
            const d = Math.hypot(mx - ponteiro.x, my - ponteiro.y);
            if (d < RAIO) f += suave(1 - d / RAIO) * 0.56 * ponteiro.forca;
          }

          // Abertura pela rolagem: uma onda do centro para fora.
          if (abre > 0) {
            const d = Math.hypot(mx - cx, my - cy) / maxD;
            const k = Math.min(Math.max(abre * 1.7 - d * 0.7, 0), 1);
            f += (1.04 - f) * suave(k);
          }

          f = Math.min(f, 1.04);
          const lado = CEL * f;
          const x = mx - lado / 2;
          const y = my - lado / 2;
          ctx.rect(x, y, lado, lado);
          if (f < 0.9) furos.push(x, y, lado);
        }
      }
      ctx.fill();

      // Profundidade: a borda de cima de cada furo fica na sombra da própria
      // parede, como na foto.
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(70, 58, 38, 0.2)";
      ctx.beginPath();
      for (let k = 0; k < furos.length; k += 3) {
        ctx.rect(furos[k], furos[k + 1], furos[k + 2], Math.max(1, furos[k + 2] * 0.22));
      }
      ctx.fill();
    }

    // Sem ponteiro nem rolagem, só a onda lenta anda: meio quadro basta
    // (30 Hz) e a thread principal fica livre na metade do tempo.
    let pular = false;
    let abreAntes = -1;

    function quadro(agora) {
      const dt = Math.min((agora - ultimo) / 1000, 0.1);
      ultimo = agora;
      t += dt;
      const abreAgora = aberturaRef.current;
      const agitado =
        abreAgora !== abreAntes ||
        ponteiro.forca > 0.01 ||
        ponteiro.alvoForca > 0;
      abreAntes = abreAgora;
      if (!agitado) {
        pular = !pular;
        if (pular) {
          raf = requestAnimationFrame(quadro);
          return;
        }
      }
      // Ponteiro suavizado por constante de tempo (independe da taxa de
      // quadros).
      const k = 1 - Math.exp(-dt / 0.12);
      ponteiro.x += (ponteiro.alvoX - ponteiro.x) * k;
      ponteiro.y += (ponteiro.alvoY - ponteiro.y) * k;
      ponteiro.forca += (ponteiro.alvoForca - ponteiro.forca) * (1 - Math.exp(-dt / 0.3));
      desenhar();
      raf = requestAnimationFrame(quadro);
    }

    function ligar() {
      if (ativo || reduzido || !visivel || document.hidden) return;
      ativo = true;
      ultimo = performance.now();
      raf = requestAnimationFrame(quadro);
    }
    function desligar() {
      ativo = false;
      cancelAnimationFrame(raf);
    }

    function aoMover(e) {
      const r = caixa.getBoundingClientRect();
      ponteiro.alvoX = e.clientX - r.left;
      ponteiro.alvoY = e.clientY - r.top;
      if (ponteiro.x < -1000) {
        ponteiro.x = ponteiro.alvoX;
        ponteiro.y = ponteiro.alvoY;
      }
      ponteiro.alvoForca = e.pointerType === "mouse" ? 1 : 0;
    }
    function aoSair() {
      ponteiro.alvoForca = 0;
    }

    medir();
    desenhar();
    caixa.dataset.pronto = "";

    const ro = new ResizeObserver(() => {
      medir();
      desenhar();
    });
    ro.observe(caixa);

    // Só anima com o painel na tela e a aba visível.
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (visivel) ligar();
      else desligar();
    });
    io.observe(caixa);

    const aoVisibilidade = () => (document.hidden ? desligar() : ligar());
    document.addEventListener("visibilitychange", aoVisibilidade);
    caixa.addEventListener("pointermove", aoMover);
    caixa.addEventListener("pointerleave", aoSair);

    // O laço só começa depois do carregamento, com o navegador ocioso: não
    // disputa a thread principal com a hidratação.
    let ocioso = 0;
    const comecar = () => {
      ocioso =
        "requestIdleCallback" in window
          ? window.requestIdleCallback(ligar, { timeout: 1200 })
          : window.setTimeout(ligar, 300);
    };
    if (document.readyState === "complete") comecar();
    else window.addEventListener("load", comecar, { once: true });

    // Com movimento reduzido não há laço: redesenha só quando a rolagem muda.
    let antes = -1;
    const vigia = reduzido
      ? window.setInterval(() => {
          const a = aberturaRef?.current ?? 0;
          if (a !== antes) {
            antes = a;
            desenhar();
          }
        }, 200)
      : 0;

    return () => {
      desligar();
      ro.disconnect();
      io.disconnect();
      clearInterval(vigia);
      window.removeEventListener("load", comecar);
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(ocioso);
      clearTimeout(ocioso);
      document.removeEventListener("visibilitychange", aoVisibilidade);
      caixa.removeEventListener("pointermove", aoMover);
      caixa.removeEventListener("pointerleave", aoSair);
    };
  }, []);

  const furo = CEL * FURO;
  const off = (CEL - furo) / 2;

  return (
    <div ref={caixaRef} className={className}>
      {/* SVG estático: a parede já existe no HTML do servidor. Some quando o
          canvas pinta o primeiro quadro (ver CSS: [data-pronto]). */}
      <svg data-parede-svg width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern id="cc-furos" width={CEL} height={CEL} patternUnits="userSpaceOnUse">
            <rect width={CEL} height={CEL} fill="white" />
            <rect x={off} y={off} width={furo} height={furo} fill="black" />
          </pattern>
          <mask id="cc-parede">
            <rect width="100%" height="100%" fill="url(#cc-furos)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="#f6f1e6" mask="url(#cc-parede)" />
      </svg>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
