"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Memórias de 4 Patas — a casca animada.
 *
 * O palco fica preso enquanto a pegada se desfaz em lembranças:
 *   1. a pegada inteira, e "Porque o amor não tem fim,";
 *   2. a tarde e depois a noite chegam (camadas de cor com opacidade —
 *      nada repinta; a tarde evita o cinza do creme misturado ao cacau);
 *   3. os pontos se soltam e sobem, cada um para o seu lugar no céu;
 *   4. "ele se transforma em memória."
 *
 * Só transform e opacity. Os destinos vêm prontos do servidor em
 * porcentagem do próprio ponto (data-dx/dy), então nada é medido aqui.
 * O pin usa `end` ancorado na viewport, nunca percentual (ver CLAUDE.md).
 */
export default function Memorias4PatasExperience({ children, className }) {
  const raiz = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = raiz.current;
      const topo = el.querySelector("[data-topo]");
      ScrollTrigger.create({
        start: 40,
        end: "max",
        onToggle: (st) => {
          if (st.isActive) topo.dataset.solido = "";
          else delete topo.dataset.solido;
        },
      });

      const noiteNoTopo = (start) =>
        ScrollTrigger.create({
          trigger: "[data-palco]",
          start,
          endTrigger: "#contato",
          end: () => "top+=" + window.innerHeight * 0.1 + " top",
          onToggle: (st) => {
            if (st.isActive) topo.dataset.noite = "";
            else delete topo.dataset.noite;
          },
        });

      const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduzido) {
        el.dataset.estatico = "";
        noiteNoTopo("top top");
        return;
      }

      const fila = [];
      const etapa = (fn) => fila.push(fn);

      etapa(() => {
        const pontos = gsap.utils.toArray("[data-ponto]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-palco]",
            start: "top top",
            end: () => "+=" + window.innerHeight * 1.8,
            pin: "[data-quadro]",
            pinSpacing: true,
            scrub: 0.8,
          },
        });

        tl.to("[data-role]", { opacity: 0, duration: 0.08 }, 0.02)
          .to("[data-tarde]", { opacity: 1, duration: 0.16 }, 0.14)
          .to("[data-noite]", { opacity: 1, duration: 0.24 }, 0.26)
          .to("[data-antes]", { opacity: 0, y: -24, duration: 0.18 }, 0.26)
          .to(
            pontos,
            {
              xPercent: (_i, p) => +p.dataset.dx,
              yPercent: (_i, p) => +p.dataset.dy,
              scale: (_i, p) => +p.dataset.e,
              opacity: (_i, p) => +p.dataset.o,
              ease: "power2.inOut",
              duration: 0.55,
              stagger: { amount: 0.2, from: "random" },
            },
            0.22,
          )
          .fromTo(
            "[data-depois]",
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.2 },
            0.7,
          )
          .to({}, { duration: 0.1 });

        // O topo fica claro enquanto há noite atrás dele: do meio do palco
        // até o fim escuro do serviço. Criado depois do pin, para medir
        // com o espaçador já no lugar.
        noiteNoTopo(() => "top top-=" + window.innerHeight * 0.35);
      });

      etapa(() => {
        gsap.utils.toArray("[data-revela]").forEach((r) => {
          gsap.from(r, {
            opacity: 0,
            y: 28,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: r,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      let i = 0;
      let espera = 0;
      const proxima = contextSafe(() => {
        const fn = fila[i++];
        if (!fn) return;
        fn();
        espera = window.setTimeout(proxima, 0);
      });
      espera = window.setTimeout(proxima, 0);
      return () => clearTimeout(espera);
    },
    { scope: raiz },
  );

  return (
    <LenisProvider disableBelowWidth={768}>
      <main ref={raiz} className={className}>
        {children}
      </main>
    </LenisProvider>
  );
}
