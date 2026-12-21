"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";
import { abertura } from "./estado";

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
    () => {
      const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
        abertura.current = 1;
        gsap.set("[data-palavra]", { opacity: 1 });
        gsap.set("[data-lamela]", { autoAlpha: 0 });
        gsap.set("[data-historia]", { opacity: 1 });
        return;
      }

      const mm = gsap.matchMedia();

      // ---- Hero: a parede cresce até sangrar e se abre ----
      // A janela começa como um painel arredondado sob o título e cresce até
      // a tela inteira; depois os furos abrem e a foto fica sozinha. As
      // margens iniciais mudam por tamanho de tela (no celular o título
      // ocupa mais altura) e batem com o clip-path inicial do CSS.
      const hero = (inicio) =>
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: "[data-hero-palco]",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              onUpdate: (st) => {
                abertura.current = gsap.utils.clamp(0, 1, (st.progress - 0.3) / 0.6);
              },
            },
          })
          .fromTo("[data-janela]", { clipPath: inicio }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.42 }, 0)
          .fromTo("[data-hero-foto]", { scale: 1.16 }, { scale: 1, duration: 1 }, 0)
          .to("[data-hero-texto]", { yPercent: -18, opacity: 0, duration: 0.26 }, 0);
      mm.add("(min-width: 768px)", () => hero("inset(50% 3% 4% 3% round 28px)"));
      mm.add("(max-width: 767px)", () => hero("inset(60% 4% 3% 4% round 20px)"));

      // ---- Fios de luz (as sancas) ----
      gsap.utils.toArray("[data-led]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 90%", end: "top 55%", scrub: 0.4 },
          }
        );
      });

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
        }
      );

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
        .fromTo("[data-sobre-foto]", { scale: 1.2 }, { scale: 1, duration: 1 }, 0)
        .to(
          "[data-lamela]",
          {
            rotateY: -92,
            duration: 0.42,
            ease: "power2.in",
            stagger: { each: 0.022, from: "center" },
          },
          0.12
        )
        .to(
          "[data-sombra]",
          { opacity: 0.55, duration: 0.42, ease: "power2.in", stagger: { each: 0.022, from: "center" } },
          0.12
        )
        .fromTo("[data-historia]", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, 0.7);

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
            }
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
          }
        );
      });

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
          }
        );
      });

      return () => mm.revert();
    },
    { scope: raiz }
  );

  return (
    <LenisProvider>
      <main ref={raiz} className={className}>
        {children}
      </main>
    </LenisProvider>
  );
}
