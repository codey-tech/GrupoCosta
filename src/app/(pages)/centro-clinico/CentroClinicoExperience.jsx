"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Centro Clínico Costa — a casca animada.
 *
 * Todo o HTML da página vem do servidor (page.jsx) como `children`; esta
 * casca só liga o Lenis e as animações por cima. Só as ilhas que precisam de
 * estado hidratam (ParedeVazada, CorpoClinico, Pedido). Antes a página
 * inteira era um componente de cliente e a hidratação era o maior bloqueio
 * da thread principal.
 *
 * Armadilhas respeitadas: nenhum estado nas dependências do useGSAP (há pin
 * na Estrutura); `end` dos pins ancorado na viewport; matchMedia revertido.
 */
export default function CentroClinicoExperience({ children, className }) {
  const raiz = useRef(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // ---- Topo: some ao descer, volta ao subir ----
      const topo = raiz.current.querySelector("[data-topo]");
      ScrollTrigger.create({
        start: 120,
        end: "max",
        onUpdate: (st) => {
          if (st.direction === 1) topo.dataset.escondido = "";
          else delete topo.dataset.escondido;
        },
        onLeaveBack: () => delete topo.dataset.escondido,
      });

      if (reduzido) {
        gsap.set("[data-palavra]", { opacity: 1 });
        gsap.set("[data-lamela]", { autoAlpha: 0 });
        gsap.set("[data-historia]", { opacity: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      // ---- Hero: saída suave ----
      // Ao rolar, o texto sobe mais rápido que a vitrine (dois planos) e
      // esmaece. A troca das fotos é da própria Vitrine.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-hero-texto]",
            start: "top top",
            end: () => "+=" + window.innerHeight,
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        })
        .to("[data-hero-texto]", { y: -90, opacity: 0.15 }, 0)
        .to("[data-hero-vitrine]", { y: 50 }, 0);

      // O resto é montado em pedaços, um por tarefa (setTimeout 0), em vez de
      // tudo de uma vez: o useGSAP roda dentro do commit do React, e criar
      // ~40 ScrollTriggers medindo layout num bloco só era a tarefa longa
      // que travava a página logo depois de carregar. A ordem segue a da
      // página — gatilhos abaixo do pin da Estrutura nascem depois dele e
      // já contam com o espaço que ele ocupa.
      const fila = [];
      const etapa = (fn) => fila.push(fn);

      // ---- Fios de luz (as sancas) ----
      etapa(() => {
        gsap.utils.toArray("[data-led]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "top 55%",
                scrub: 0.4,
              },
            },
          );
        });
      });

      etapa(() => {
        // ---- Manifesto: as palavras acendem ----
        gsap.fromTo(
          "[data-palavra]",
          { opacity: 0.22 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: "[data-manifesto]",
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          },
        );
      });

      etapa(() => {
        // ---- Sobre: a persiana ----
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: "#sobre",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
            },
          })
          .fromTo(
            "[data-sobre-foto]",
            { scale: 1.2 },
            { scale: 1, duration: 1 },
            0,
          )
          .to(
            "[data-lamela]",
            {
              // Cada metade gira para o seu lado e passa de 90°. Girando
              // todas para o mesmo lado, as lamelas à direita de quem olha
              // continuavam mostrando a face da frente de viés (perspectiva)
              // e a foto não abria inteira naquele lado.
              rotateY: (i, _el, todas) => (i < todas.length / 2 ? -105 : 105),
              duration: 0.42,
              ease: "power2.in",
              stagger: { each: 0.022, from: "center" },
            },
            0.12,
          )
          .to(
            "[data-sombra]",
            {
              opacity: 0.55,
              duration: 0.42,
              ease: "power2.in",
              stagger: { each: 0.022, from: "center" },
            },
            0.12,
          )
          .set("[data-lamela]", { autoAlpha: 0 }, 0.68)
          .fromTo(
            "[data-historia]",
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" },
            0.7,
          );
      });

      etapa(() => {
        // ---- Estrutura: galeria lateral fixa (desktop) ----
        mm.add("(min-width: 1024px)", () => {
          const trilho = raiz.current.querySelector("[data-trilho]");
          const distancia = () => trilho.scrollWidth - window.innerWidth;
          const lateral = gsap.to(trilho, {
            x: () => -distancia(),
            ease: "none",
            scrollTrigger: {
              trigger: "[data-galeria]",
              start: "top top",
              // Ancorado na viewport, não em percentual (compõe a cada refresh).
              end: () => "+=" + distancia(),
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
          gsap.utils.toArray("[data-ambiente] img").forEach((img) => {
            gsap.fromTo(
              img,
              { xPercent: -8 },
              {
                xPercent: 8,
                ease: "none",
                scrollTrigger: {
                  trigger: img.closest("[data-ambiente]"),
                  containerAnimation: lateral,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });
          gsap.fromTo(
            "[data-progresso]",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-galeria]",
                start: "top top",
                end: () => "+=" + distancia(),
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });

      etapa(() => {
        // ---- Revelações curtas ----
        gsap.utils.toArray("[data-revela]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 36,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      etapa(() => {
        // Títulos: cada linha sobe de dentro da própria máscara.
        gsap.utils.toArray("[data-titulo]").forEach((el) => {
          gsap.from(el.querySelectorAll("[data-linha-titulo]"), {
            yPercent: 105,
            duration: 1.05,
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

      etapa(() => {
        // Exames: linhas entram uma a uma.
        gsap.from("[data-exame]", {
          opacity: 0,
          x: -24,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: "[data-exames]",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      etapa(() => {
        gsap.utils.toArray("[data-paralaxe]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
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

      return () => {
        clearTimeout(espera);
        mm.revert();
      };
    },
    { scope: raiz },
  );

  return (
    <LenisProvider>
      <main ref={raiz} className={className}>
        {children}
      </main>
    </LenisProvider>
  );
}
