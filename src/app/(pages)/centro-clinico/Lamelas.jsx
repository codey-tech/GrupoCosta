"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import s from "./clinica.module.css";

/**
 * Sobre — as lamelas.
 *
 * A parte de baixo da parede da recepção é feita de ripas verticais. Aqui o
 * papel creme com o nome vazado é cortado nessas ripas, e a rolagem gira cada
 * uma no próprio eixo, em cascata, como uma persiana.
 *
 * DESEMPENHO — por que uma textura e não SVG:
 * a primeira versão tinha um SVG com máscara dentro de cada lamela. Máscara
 * SVG dentro de elemento girando em 3D é repintada a cada quadro (12 vezes,
 * na tela inteira) e a persiana travava. Agora o papel com o nome vazado é
 * desenhado UMA vez num canvas fora da tela, vira imagem, e cada lamela é só
 * um <div> com essa imagem de fundo deslocada. Girar um div com fundo
 * estático é trabalho do compositor: não repinta nada.
 *
 * O canvas também mede o texto de verdade (measureText), então o nome ocupa
 * a largura exata da tela em qualquer tamanho, sem chute de vw.
 *
 * As lamelas giram pelo GSAP da casca (`[data-lamela]`, `[data-sombra]`).
 */
export const N_LAMELAS = 12;

const PAPEL = "#fdf9ee";

export default function Lamelas({ foto }) {
  const palcoRef = useRef(null);

  useEffect(() => {
    const palco = palcoRef.current;
    if (!palco) return;
    let url = "";
    let cancelado = false;
    let espera = 0;

    async function gerar() {
      // A fonte precisa estar carregada antes de desenhar, senão o canvas
      // usa a de reserva e o nome sai em outra letra.
      try {
        await document.fonts.ready;
      } catch {}
      if (cancelado) return;

      const W = palco.clientWidth;
      const H = palco.clientHeight;
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const c = document.createElement("canvas");
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      const ctx = c.getContext("2d");
      ctx.scale(dpr, dpr);

      ctx.fillStyle = PAPEL;
      ctx.fillRect(0, 0, W, H);

      const familia = getComputedStyle(palco).fontFamily;
      const estreito = W < 768;
      const linhas = estreito
        ? [
            ["Sobre o", 300, false, 0.4],
            ["Centro", 900, true, 1],
            ["Clínico", 900, true, 1],
            ["Costa", 900, true, 1],
          ]
        : [
            ["Sobre o", 300, false, 0.36],
            ["Centro Clínico", 900, true, 1],
            ["Costa", 900, true, 1],
          ];

      // Tamanho: a linha forte mais larga ocupa 84% da largura; e o bloco
      // todo cabe em 74% da altura.
      const fonte = (peso, italico, px) =>
        `${italico ? "italic " : ""}${peso} ${px}px ${familia}`;
      ctx.font = fonte(900, true, 100);
      const larga = Math.max(
        ...linhas.filter((l) => l[3] === 1).map((l) => ctx.measureText(l[0]).width)
      );
      let base = (W * 0.84 * 100) / larga;
      const alturaBloco = (px) =>
        linhas.reduce((t, l) => t + px * l[3] * 0.96, 0);
      base = Math.min(base, (H * 0.74 * base) / alturaBloco(base));

      ctx.globalCompositeOperation = "destination-out";
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      let y = (H - alturaBloco(base)) / 2;
      for (const [texto, peso, italico, escala] of linhas) {
        const px = base * escala;
        ctx.font = fonte(peso, italico, px);
        if ("letterSpacing" in ctx) ctx.letterSpacing = `${-0.045 * px}px`;
        y += px * 0.96;
        ctx.fillText(texto, W / 2, y - px * 0.18);
      }

      c.toBlob(
        (blob) => {
          if (!blob || cancelado) return;
          const novo = URL.createObjectURL(blob);
          palco.style.setProperty("--textura", `url(${novo})`);
          palco.style.setProperty("--lw", `${W}px`);
          palco.dataset.pronto = "";
          if (url) URL.revokeObjectURL(url);
          url = novo;
        },
        "image/png"
      );
    }

    gerar();
    const ro = new ResizeObserver(() => {
      clearTimeout(espera);
      espera = window.setTimeout(gerar, 180);
    });
    ro.observe(palco);

    return () => {
      cancelado = true;
      ro.disconnect();
      clearTimeout(espera);
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <div ref={palcoRef} className={s.lamelasPalco}>
      <div data-sobre-foto className={s.sobreFoto}>
        <Image src={foto.src} alt={foto.alt} fill sizes="100vw" />
      </div>
      <div className={s.lamelas} aria-hidden="true">
        {Array.from({ length: N_LAMELAS }, (_, i) => (
          <div
            key={i}
            data-lamela
            className={s.lamela}
            style={{
              left: `${(i * 100) / N_LAMELAS}%`,
              // +2px: as lamelas se sobrepõem um pouco e somem as frestas de
              // antisserrilhado entre camadas.
              width: `calc(${100 / N_LAMELAS}% + 2px)`,
              // Fundo do tamanho do palco, deslocado em px exatos: cada
              // lamela mostra só a sua fatia e o nome emenda sem degrau.
              backgroundPosition: `calc(var(--lw, 100vw) * ${-i / N_LAMELAS}) 0`,
            }}
          >
            <span data-sombra className={s.lamelaSombra} />
          </div>
        ))}
      </div>
    </div>
  );
}
