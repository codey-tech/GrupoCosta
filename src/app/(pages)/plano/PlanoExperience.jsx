"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Plano Costa — a casca animada.
 *
 * Todo o HTML vem do servidor (page.jsx) como `children`; esta casca só liga
 * o Lenis (desligado no celular, onde a rolagem nativa é mais fluida) e as
 * animações. Hidratam só as ilhas de venda: Familia, Planos, RedeCategorias
 * e o modal de adesão.
 *
 * Regras de desempenho herdadas do Centro Clínico (ver CLAUDE.md): só
 * transform e opacity animam; nada de backdrop-filter sobre animação; e os
 * gatilhos são montados por etapas, um por tarefa, na ordem da página.
 */
export default function PlanoExperience({ children, className }) {
  const raiz = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Topo: transparente sobre o hero, sólido depois dele.
      const topo = raiz.current.querySelector("[data-topo]");
      ScrollTrigger.create({
        start: 40,
        end: "max",
        onToggle: (st) => {
          if (st.isActive) topo.dataset.solido = "";
          else delete topo.dataset.solido;
        },
      });

      if (reduzido) {
        gsap.set("[data-rota]", { strokeDashoffset: 0 });
        return;
      }

      // ---- Hero: a faixa do vídeo cresce até a largura toda ----
      // O elemento já tem a largura da tela e começa encolhido por --s0
      // (escala, não largura): o vídeo não muda de tamanho de layout e nada
      // repinta. O raio é dividido por --s0 no CSS.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-faixa]",
            start: "top 85%",
            end: "top top",
            scrub: 0.4,
          },
        })
        .fromTo(
          "[data-faixa]",
          {
            scale: () =>
              parseFloat(
                getComputedStyle(
                  raiz.current.querySelector("[data-faixa]"),
                ).getPropertyValue("--s0"),
              ) || 0.9,
          },
          { scale: 1 },
          0,
        )
        .fromTo("[data-faixa-video]", { yPercent: -8 }, { yPercent: 6 }, 0);

      const fila = [];
      const etapa = (fn) => fila.push(fn);

      // ---- Títulos: linhas sobem de dentro da máscara ----
      etapa(() => {
        gsap.utils.toArray("[data-titulo]").forEach((el) => {
          gsap.from(el.querySelectorAll("[data-linha]"), {
            yPercent: 105,
            duration: 1,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      // ---- Benefícios: cada grupo entra quando chega ----
      etapa(() => {
        gsap.utils.toArray("[data-grupo]").forEach((el) => {
          gsap.from(el.querySelectorAll("[data-item]"), {
            opacity: 0,
            y: 18,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      // ---- Rede: as rotas se desenham a partir de Taquari ----
      etapa(() => {
        gsap.fromTo(
          "[data-rota]",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "power2.out",
            duration: 1.4,
            stagger: 0.12,
            scrollTrigger: {
              trigger: "[data-mapa]",
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          },
        );
        gsap.from("[data-cidade]", {
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.3,
          scrollTrigger: {
            trigger: "[data-mapa]",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // ---- Planos: cartões em cascata ----
      etapa(() => {
        gsap.from("[data-plano]", {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: "[data-planos]",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // ---- Revelações curtas ----
      etapa(() => {
        gsap.utils.toArray("[data-revela]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 30,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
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
