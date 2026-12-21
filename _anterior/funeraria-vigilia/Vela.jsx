"use client";

import { useEffect, useRef } from "react";

/**
 * A vela da vigília.
 *
 * Um canvas 2D desenhado à mão, sem biblioteca. A página é uma noite que
 * termina em amanhecer, e a vela é o relógio dela: acende no hero, desce
 * para a margem, vai queimando conforme a leitura avança e apaga quando o dia
 * chega (seção do amanhecer).
 *
 * Quem manda é `estadoRef.current`, escrito pelo ScrollTrigger do pai:
 *   queima  0..1  quanto da vela já queimou
 *   apagar  0..1  0 = acesa, 1 = apagada
 *   visivel bool  false = não desenha (celular, depois do hero)
 *
 * Por que não estado React: o scroll escreve isso dezenas de vezes por
 * segundo, e cada escrita de estado renderizaria a árvore inteira.
 *
 * O halo é um <div> com gradiente, e não pintura no canvas: muda só
 * `opacity` e `transform`, que o compositor resolve sem repintar, e pode ser
 * bem maior que a vela sem aumentar o canvas.
 */

// Medidas em px CSS, no tamanho natural (escala 1).
const W = 180;
const H = 460;
const CORPO_L = 52; // largura da vela
const CORPO_H = 232; // altura inteira, antes de queimar
const BASE_Y = H - 18; // onde a vela pousa
const QUEIMA_MAX = 0.8; // nunca some inteira: sobra um toco

export default function Vela({ estadoRef, brilhoRef, className = "" }) {
  const canvasRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const halo = haloRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Estado do desenho. Declarado ANTES de qualquer função que o use — com
    // `let` embaixo, a primeira chamada cai na zona morta temporal (já
    // custou a página inteira nas Ambulâncias).
    let t = 0;
    let ultimo = performance.now();
    let chama = 1; // escala atual da chama, persegue (1 - apagar)
    let rajada = 0; // sopro ocasional que inclina a chama
    let alvoRajada = 0;
    let proximaRajada = 2;
    let fumacaDesde = -1; // instante em que apagou; -1 = sem fumaça
    let raf = 0;

    const lerp = (a, b, k) => a + (b - a) * k;

    function desenhar() {
      const e = estadoRef?.current || {};
      const queima = Math.min(Math.max(e.queima || 0, 0), 1);
      const apagar = Math.min(Math.max(e.apagar || 0, 0), 1);

      ctx.clearRect(0, 0, W, H);

      const altura = CORPO_H * (1 - QUEIMA_MAX * queima);
      const topo = BASE_Y - altura;
      const cx = W / 2;
      const x0 = cx - CORPO_L / 2;

      // ---- Corpo de cera ----
      const cera = ctx.createLinearGradient(x0, 0, x0 + CORPO_L, 0);
      cera.addColorStop(0, "#d9cdb8");
      cera.addColorStop(0.35, "#f6efe2");
      cera.addColorStop(0.62, "#efe5d3");
      cera.addColorStop(1, "#bfb19a");
      ctx.fillStyle = cera;
      ctx.beginPath();
      ctx.moveTo(x0, topo + 5);
      ctx.lineTo(x0, BASE_Y - 4);
      ctx.quadraticCurveTo(x0, BASE_Y, x0 + 4, BASE_Y);
      ctx.lineTo(x0 + CORPO_L - 4, BASE_Y);
      ctx.quadraticCurveTo(x0 + CORPO_L, BASE_Y, x0 + CORPO_L, BASE_Y - 4);
      ctx.lineTo(x0 + CORPO_L, topo + 5);
      ctx.closePath();
      ctx.fill();

      // Luz da chama atravessando a cera perto do topo (cera translúcida).
      const acesa = chama;
      if (acesa > 0.02) {
        const luz = ctx.createLinearGradient(0, topo, 0, topo + 70);
        luz.addColorStop(0, `rgba(255, 190, 110, ${0.55 * acesa})`);
        luz.addColorStop(1, "rgba(255, 190, 110, 0)");
        ctx.fillStyle = luz;
        ctx.fillRect(x0, topo + 4, CORPO_L, 70);
      }

      // Poça de cera no topo.
      ctx.fillStyle = acesa > 0.02 ? "#fff3dc" : "#e9dfcd";
      ctx.beginPath();
      ctx.ellipse(cx, topo + 5, CORPO_L / 2, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // ---- Pavio ----
      const pavioTopo = topo - 9;
      ctx.strokeStyle = "#2a1d14";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx, topo + 4);
      ctx.quadraticCurveTo(cx + 1.5, topo - 3, cx + 0.5 + rajada * 0.08, pavioTopo);
      ctx.stroke();
      if (acesa > 0.05) {
        // Ponta em brasa.
        ctx.fillStyle = `rgba(255, 120, 40, ${0.9 * acesa})`;
        ctx.beginPath();
        ctx.arc(cx + 0.5 + rajada * 0.08, pavioTopo, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // ---- Chama ----
      // O tremor é soma de senos com frequências que não se repetem juntas,
      // mais uma rajada ocasional: chama de verdade não é periódica.
      let intensidade = 0;
      if (acesa > 0.01) {
        const tremor =
          0.06 * Math.sin(t * 7.3) +
          0.04 * Math.sin(t * 13.1 + 2.1) +
          0.025 * Math.sin(t * 23.7 + 0.7);
        const balanco =
          2.0 * Math.sin(t * 1.7) + 1.2 * Math.sin(t * 3.9 + 1.1) + rajada;
        const h = 64 * acesa * (1 + tremor - Math.abs(rajada) * 0.02);
        const w = 11.5 * Math.max(acesa, 0.35);
        const fx = cx + 0.5;
        const fy = pavioTopo + 3;
        const ponta = fx + balanco * acesa;
        intensidade = 1 + tremor * 2;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        const forma = (escala, desloca = 0) => {
          const hh = h * escala;
          const ww = w * escala;
          ctx.beginPath();
          ctx.moveTo(fx, fy + ww * 0.4 + desloca);
          ctx.bezierCurveTo(
            fx - ww * 1.05, fy + desloca,
            fx - ww * 0.6, fy - hh * 0.55,
            fx + (ponta - fx) * escala, fy - hh
          );
          ctx.bezierCurveTo(
            fx + ww * 0.6, fy - hh * 0.55,
            fx + ww * 1.05, fy + desloca,
            fx, fy + ww * 0.4 + desloca
          );
          ctx.closePath();
        };

        // Envoltório laranja, largo e fraco.
        let g = ctx.createRadialGradient(fx, fy - h * 0.25, 1, fx, fy - h * 0.35, h * 0.9);
        g.addColorStop(0, `rgba(255, 170, 70, ${0.55 * acesa})`);
        g.addColorStop(0.6, `rgba(255, 110, 30, ${0.28 * acesa})`);
        g.addColorStop(1, "rgba(255, 90, 20, 0)");
        ctx.fillStyle = g;
        forma(1.25, 2);
        ctx.fill();

        // Corpo amarelo.
        g = ctx.createRadialGradient(fx, fy - h * 0.2, 1, fx, fy - h * 0.3, h * 0.75);
        g.addColorStop(0, `rgba(255, 246, 210, ${0.95 * acesa})`);
        g.addColorStop(0.45, `rgba(255, 205, 110, ${0.8 * acesa})`);
        g.addColorStop(1, "rgba(255, 140, 40, 0)");
        ctx.fillStyle = g;
        forma(1);
        ctx.fill();

        // Núcleo quase branco.
        g = ctx.createRadialGradient(fx, fy - h * 0.18, 0, fx, fy - h * 0.18, h * 0.32);
        g.addColorStop(0, `rgba(255, 255, 245, ${0.95 * acesa})`);
        g.addColorStop(1, "rgba(255, 240, 200, 0)");
        ctx.fillStyle = g;
        forma(0.55, -1);
        ctx.fill();

        // Base azulada, rente ao pavio.
        g = ctx.createRadialGradient(fx, fy + 2, 0, fx, fy + 2, w * 1.1);
        g.addColorStop(0, `rgba(110, 150, 255, ${0.45 * acesa})`);
        g.addColorStop(1, "rgba(110, 150, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(fx, fy + 2, w * 1.1, w * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // ---- Fumaça ----
      // Só depois de apagar: três fios que sobem, ondulam e somem em ~3,5 s.
      if (fumacaDesde >= 0) {
        const idade = t - fumacaDesde;
        if (idade < 3.5) {
          ctx.save();
          ctx.lineCap = "round";
          for (let fio = 0; fio < 3; fio++) {
            const a = Math.max(0, 0.32 * (1 - idade / 3.5)) * (1 - fio * 0.25);
            ctx.strokeStyle = `rgba(210, 205, 200, ${a})`;
            ctx.lineWidth = 1.4 + fio * 0.6;
            ctx.beginPath();
            const subida = Math.min(idade * 70, 160);
            for (let i = 0; i <= 24; i++) {
              const k = i / 24;
              const y = pavioTopo - k * subida;
              const x =
                cx +
                Math.sin(k * 6 + t * 1.6 + fio * 1.9) * (4 + k * 14) +
                k * fio * 3;
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // ---- Halo e brilho para quem está em volta ----
      const brilho = acesa * (0.82 + 0.18 * Math.min(intensidade, 1.25));
      if (halo) {
        halo.style.opacity = String(brilho * 0.9);
        halo.style.transform = `translate3d(-50%, ${pavioTopo - 30 - H / 2}px, 0) scale(${0.92 + 0.08 * intensidade})`;
      }
      if (brilhoRef?.current) {
        brilhoRef.current.style.setProperty("--brilho", brilho.toFixed(3));
      }
    }

    function quadro(agora) {
      const dt = Math.min((agora - ultimo) / 1000, 0.1);
      ultimo = agora;
      t += dt;

      const e = estadoRef?.current || {};
      if (e.visivel !== false) {
        // A chama persegue o alvo com constante de tempo em segundos, não
        // por quadro: o mesmo apagar a 60 Hz e a 120 Hz.
        const alvo = 1 - Math.min(Math.max(e.apagar || 0, 0), 1);
        const antes = chama;
        chama = lerp(chama, alvo, 1 - Math.exp(-dt / 0.18));
        if (antes > 0.08 && chama <= 0.08 && alvo === 0) fumacaDesde = t;
        if (chama > 0.3) fumacaDesde = -1;

        proximaRajada -= dt;
        if (proximaRajada <= 0) {
          alvoRajada = (Math.random() - 0.5) * 7;
          proximaRajada = 2.5 + Math.random() * 4;
        }
        alvoRajada = lerp(alvoRajada, 0, 1 - Math.exp(-dt / 0.9));
        rajada = lerp(rajada, alvoRajada, 1 - Math.exp(-dt / 0.25));

        desenhar();
      }
      raf = requestAnimationFrame(quadro);
    }

    function iniciar() {
      cancelAnimationFrame(raf);
      ultimo = performance.now();
      raf = requestAnimationFrame(quadro);
    }

    // Aba de fundo: o rAF já congela sozinho, mas o `dt` acumulado viraria um
    // salto na volta. Parar e reiniciar zera o relógio.
    function aoMudarVisibilidade() {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduzido) iniciar();
    }

    // Um quadro parado já no primeiro paint. O laço só começa depois do
    // carregamento, com o navegador ocioso: a chama não disputa a thread
    // principal com a hidratação (era o maior bloqueio da página).
    t = 1.3;
    desenhar();
    let espera = 0;
    let ocioso = 0;
    const comecar = () => {
      if ("requestIdleCallback" in window) {
        ocioso = window.requestIdleCallback(iniciar, { timeout: 1200 });
      } else {
        espera = window.setTimeout(iniciar, 300);
      }
    };
    if (!reduzido) {
      if (document.readyState === "complete") comecar();
      else window.addEventListener("load", comecar, { once: true });
      document.addEventListener("visibilitychange", aoMudarVisibilidade);
    }

    return () => {
      window.removeEventListener("load", comecar);
      if (ocioso && "cancelIdleCallback" in window) window.cancelIdleCallback(ocioso);
      clearTimeout(espera);
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", aoMudarVisibilidade);
    };
  }, [estadoRef, brilhoRef]);

  return (
    <div className={className} aria-hidden="true">
      <div
        ref={haloRef}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 520,
          height: 520,
          marginTop: -260,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,190,110,0.34) 0%, rgba(255,160,80,0.12) 32%, rgba(255,140,60,0) 68%)",
          pointerEvents: "none",
          opacity: 0,
        }}
      />
      <canvas
        ref={canvasRef}
        style={{ position: "relative", display: "block", width: W, height: H }}
      />
    </div>
  );
}
