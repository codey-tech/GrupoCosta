"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Memorial da Paz — a casca animada.
 *
 * O arco da abertura cresce até cobrir a tela. A escala final é calculada da
 * própria caixa do arco: largura suficiente para a tela inteira e altura reta
 * (sem o semicírculo) maior que a viewport — aí o topo arredondado já saiu
 * pela parte de cima e não sobra canto verde. A foto dentro recebe a escala
 * inversa a cada atualização, então fica parada enquanto a moldura cresce.
 *
 * Ritmo do Memorial: revelações longas (~1s). Só transform e opacity.
 */
export default function MemorialExperience({ children, className }) {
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

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.dataset.estatico = "";
        return;
      }

      const fila = [];
      const etapa = (fn) => fila.push(fn);

      etapa(() => {
        const arco = el.querySelector("[data-arco]");
        const alameda = el.querySelector("[data-alameda]");

        // offsetWidth/Height ignoram o transform: medem o arco em repouso.
        const escalaFinal = () => {
          const w = arco.offsetWidth;
          const h = arco.offsetHeight;
          const reta = h - w / 2;
          return (
            Math.max(window.innerWidth / w, window.innerHeight / reta) * 1.03
          );
        };

        gsap
          .timeline({
            defaults: { ease: "none" },
            // A foto leva a escala inversa do arco a cada quadro.
            onUpdate: () =>
              gsap.set(alameda, {
                scale: 1 / gsap.getProperty(arco, "scale"),
              }),
            scrollTrigger: {
              trigger: "[data-palco]",
              start: "top top",
              end: () => "+=" + window.innerHeight * 1.5,
              pin: "[data-quadro]",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          })
          .to("[data-cabeca]", { opacity: 0, y: -60, duration: 0.3 }, 0)
          .fromTo(
            arco,
            { scale: 1 },
            {
              scale: escalaFinal,
              duration: 0.7,
              ease: "power2.in",
            },
            0,
          )
          .fromTo(
            "[data-alameda-zoom]",
            { scale: 1.18 },
            { scale: 1, duration: 0.9 },
            0,
          )
          .to("[data-veu]", { opacity: 1, duration: 0.25 }, 0.62)
          .fromTo(
            "[data-frase]",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.25 },
            0.68,
          )
          .to({}, { duration: 0.1 });
      });

      // O ano: algarismos sobem um a um.
      etapa(() => {
        gsap.from("[data-digito]", {
          yPercent: 110,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.09,
          scrollTrigger: {
            trigger: "[data-ano]",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
        gsap.fromTo(
          "[data-paralaxe]",
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-paralaxe]",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      });

      // Os nichos sobem em cascata, cada um com a sua parte da foto.
      etapa(() => {
        gsap.from("[data-nicho]", {
          yPercent: 18,
          opacity: 0,
          duration: 1.3,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: {
            trigger: "[data-nichos]",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      etapa(() => {
        gsap.utils.toArray("[data-revela]").forEach((r) => {
          gsap.from(r, {
            opacity: 0,
            y: 26,
            duration: 1.05,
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
