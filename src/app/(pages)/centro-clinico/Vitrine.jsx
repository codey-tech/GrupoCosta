"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import s from "./clinica.module.css";

const INTERVALO = 5.5; // segundos em cada foto

/**
 * A vitrine do hero: uma foto alta que passa sozinha pelos ambientes.
 *
 * A troca é uma cortina que sobe: a moldura da foto nova entra de baixo
 * enquanto a imagem dentro dela desce na mesma medida — a foto fica parada
 * no lugar e só a borda se move. Na de baixo, a imagem sobe um pouco
 * (paralaxe). Tudo por `transform`: o compositor faz sem repintar.
 *
 * Cada foto aproxima devagar enquanto está na tela, e o indicador dela
 * enche no mesmo tempo. Tocar num indicador leva direto para a foto.
 *
 * Para sozinha com a aba escondida, com a vitrine fora da tela e com
 * movimento reduzido (aí só troca pelo toque, sem animação).
 */
export default function Vitrine({ fotos }) {
  const raiz = useRef(null);
  const controle = useRef(null);
  const [atual, setAtual] = useState(0);

  // Toda a lógica é imperativa e vive no efeito: o GSAP manda nos elementos,
  // o React só guarda qual foto está na legenda.
  useEffect(() => {
    const el = raiz.current;
    const n = fotos.length;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slide = (i) => el.querySelector(`[data-slide="${i}"]`);
    const barra = (i) => el.querySelector(`[data-barra="${i}"]`);
    let atualI = 0;
    let ocupado = false;
    let relogio = null;
    let naTela = true;

    // Aproximação lenta da foto ativa + indicador enchendo; ao terminar,
    // chama a próxima.
    function correr(i) {
      relogio?.kill();
      gsap.set(el.querySelectorAll("[data-barra]"), { scaleX: 0 });
      const img = slide(i).querySelector("[data-img]");
      relogio = gsap
        .timeline({ onComplete: () => irPara((atualI + 1) % n) })
        .fromTo(barra(i), { scaleX: 0 }, { scaleX: 1, duration: INTERVALO, ease: "none" }, 0)
        .fromTo(img, { scale: 1.1 }, { scale: 1, duration: INTERVALO + 1.2, ease: "none" }, 0);
      if (!naTela || document.hidden) relogio.pause();
    }

    function irPara(i) {
      const de = atualI;
      if (i === de || ocupado) return;
      atualI = i;
      setAtual(i);

      if (reduzido) {
        gsap.set(slide(de), { autoAlpha: 0, zIndex: 0 });
        gsap.set(slide(i), { autoAlpha: 1, zIndex: 2 });
        return;
      }

      ocupado = true;
      relogio?.kill();
      const entra = slide(i);
      const sai = slide(de);
      const entraImg = entra.querySelector("[data-img]");
      const saiImg = sai.querySelector("[data-img]");
      gsap.set(sai, { zIndex: 1 });
      gsap.set(entra, { zIndex: 2, autoAlpha: 1 });
      gsap
        .timeline({
          defaults: { duration: 1.25, ease: "expo.inOut" },
          onComplete: () => {
            gsap.set(sai, { autoAlpha: 0, zIndex: 0 });
            gsap.set(saiImg, { yPercent: 0 });
            ocupado = false;
          },
        })
        .fromTo(entra, { yPercent: 100 }, { yPercent: 0 }, 0)
        .fromTo(entraImg, { yPercent: -100, scale: 1.18 }, { yPercent: 0, scale: 1.1 }, 0)
        .to(saiImg, { yPercent: -18 }, 0)
        .add(() => correr(i), 0.9);
    }

    controle.current = { irPara };

    // Estado inicial: só a primeira visível.
    for (let i = 1; i < n; i++) gsap.set(slide(i), { autoAlpha: 0, zIndex: 0 });
    gsap.set(slide(0), { zIndex: 2 });
    if (reduzido) return () => (controle.current = null);

    correr(0);

    // Pausa fora da tela e com a aba escondida.
    const atualizar = () => {
      if (!naTela || document.hidden) relogio?.pause();
      else relogio?.resume();
    };
    const io = new IntersectionObserver(([e]) => {
      naTela = e.isIntersecting;
      atualizar();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", atualizar);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", atualizar);
      relogio?.kill();
      controle.current = null;
    };
  }, [fotos]);

  const foto = fotos[atual];

  return (
    <div ref={raiz} className={s.vitrine}>
      <div className={s.vitrineQuadro}>
        {fotos.map((f, i) => (
          <div key={f.src} data-slide={i} className={s.slide}>
            <div data-img className={s.slideImg}>
              <Image
                src={f.src}
                alt={f.alt}
                fill
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                sizes="(min-width: 1024px) 46vw, 92vw"
              />
            </div>
          </div>
        ))}
        {/* O fio de luz da sanca no alto da moldura. */}
        <span className={s.vitrineLuz} aria-hidden="true" />
      </div>

      <div className={s.vitrinePe}>
        <p className={s.vitrineLegenda} aria-live="polite">
          <span>{String(atual + 1).padStart(2, "0")}</span>
          <em key={foto.legenda + atual}>{foto.legenda}</em>
        </p>
        <div className={s.indicadores} role="tablist" aria-label="Ambientes da clínica">
          {fotos.map((f, i) => (
            <button
              key={f.src}
              type="button"
              role="tab"
              aria-selected={i === atual}
              aria-label={`${f.legenda} (${i + 1} de ${fotos.length})`}
              className={s.indicador}
              onClick={() => controle.current?.irPara(i)}
            >
              <span data-barra={i} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
