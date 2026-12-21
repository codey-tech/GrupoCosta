"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Funerária Costa — a casca animada.
 *
 * Todo o HTML vem do servidor (page.jsx) como `children`. Aqui só se liga o
 * Lenis (desligado no celular) e as animações. Só o compositor de coroas
 * hidrata além desta casca.
 *
 * Ritmo de luto: revelações longas (~1s), nada que salte. Só transform e
 * opacity animam (ver "Desempenho" no CLAUDE.md), e os gatilhos são montados
 * por etapas, um por tarefa, para não criar uma tarefa longa na hidratação.
 * O título do hero entra por CSS: é o LCP e não pode esperar o JavaScript.
 */
export default function FunerariaExperience({ children, className }) {
  const raiz = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = raiz.current;
      const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Topo sólido depois do começo; barra do celular depois do hero.
      const topo = el.querySelector("[data-topo]");
      ScrollTrigger.create({
        start: 40,
        end: "max",
        onToggle: (st) => {
          if (st.isActive) topo.dataset.solido = "";
          else delete topo.dataset.solido;
        },
      });
      ScrollTrigger.create({
        trigger: "#funeraria",
        start: "top 60%",
        endTrigger: "#contato",
        end: "top 70%",
        onToggle: (st) => {
          if (st.isActive) el.dataset.barra = "";
          else delete el.dataset.barra;
        },
      });

      // Serviços: o post do painel acompanha o item que está no centro.
      // Não é animação de rolagem — só troca um atributo; o CSS cruza.
      const posts = el.querySelectorAll("[data-post]");
      el.querySelectorAll("[data-servico]").forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (st) => {
            if (!st.isActive) return;
            const n = item.dataset.servico;
            posts.forEach((p) => {
              if (p.dataset.post === n) p.dataset.ativo = "";
              else delete p.dataset.ativo;
            });
            el.querySelectorAll("[data-servico]").forEach((i) => {
              if (i === item) i.dataset.ativo = "";
              else delete i.dataset.ativo;
            });
          },
        });
      });

      if (reduzido) return;

      const fila = [];
      const etapa = (fn) => fila.push(fn);

      // ---- Hero: a foto desce mais devagar que a página ----
      etapa(() => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: "#inicio",
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          })
          .to("[data-hero-foto-img]", { yPercent: 12, scale: 1.06 }, 0)
          .to("[data-hero-contra]", { yPercent: -60 }, 0);
      });

      // ---- Títulos: linhas sobem de dentro da máscara ----
      etapa(() => {
        gsap.utils.toArray("[data-titulo]").forEach((t) => {
          gsap.from(t.querySelectorAll("[data-linha]"), {
            yPercent: 108,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.09,
            scrollTrigger: {
              trigger: t,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      // ---- A frase da marca acende palavra por palavra ----
      etapa(() => {
        gsap.fromTo(
          "[data-palavra]",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: "[data-frase]",
              start: "top 80%",
              end: "bottom 45%",
              scrub: 0.6,
            },
          },
        );
      });

      // ---- Capela: a foto assenta enquanto passa ----
      etapa(() => {
        gsap.fromTo(
          "[data-capela-img]",
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-capela]",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      });

      // ---- Cartões em cascata ----
      etapa(() => {
        gsap.utils.toArray("[data-cartao]").forEach((c, i) => {
          gsap.from(c, {
            opacity: 0,
            y: 40,
            duration: 1,
            delay: (i % 2) * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: c,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      // ---- Revelações curtas ----
      etapa(() => {
        gsap.utils.toArray("[data-revela]").forEach((r) => {
          gsap.from(r, {
            opacity: 0,
            y: 24,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: r,
              start: "top 90%",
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
