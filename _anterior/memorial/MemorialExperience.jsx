"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import { ABERTURA, ESTACOES, ONDE, CONTATO } from "./content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * MEMORIAL DA PAZ
 *
 * A página é uma ALAMEDA.
 *
 * A foto do portão é uma avenida de palmeiras que recua até o fundo, e é ela
 * que dá a forma de tudo: a página desce por uma linha dourada central — a
 * faixa do meio do caminho — e as seções são estações ao longo dela. Não há
 * grade de cartões nem cabeçalho fixo; caminha-se.
 *
 * Por que não se parece com a Funerária, que também é serifada e também trata
 * de luto: lá o assunto é o dia da despedida, e a página é um livro de papel
 * claro, lida de uma vez. Aqui o assunto é o depois — o lugar para onde se
 * volta. Verde de mata, dourado, caixa alta lapidar e revelações longas.
 *
 * SOBRE O CONTEÚDO: esta é a página mais curta do site porque é tudo o que o
 * cliente confirmou. Não a alongue com texto genérico sobre cemitérios. Ver o
 * aviso no topo de `content.js`.
 */
export default function MemorialExperience() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // A linha da alameda se desenha conforme a página desce.
        gsap.fromTo(
          "[data-alameda]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-caminho]",
              start: "top 80%",
              end: "bottom bottom",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );

        // Revelações longas: é o ritmo do assunto. Um fade de 0,4s aqui soa
        // apressado do mesmo jeito que uma cortina soaria na página das
        // ambulâncias.
        gsap.utils.toArray("[data-surge]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 26,
            duration: 1.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              // Sem isto, quem volta ao topo encontra tudo estático.
              toggleActions: "play none none reverse",
            },
          });
        });

        gsap.utils.toArray("[data-cortina]").forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      // `matchMedia` não é revertido pelo contexto do useGSAP.
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="mp overflow-x-clip bg-[var(--mata)] text-[var(--clara)]"
    >
      {/* ==================== ABERTURA ==================== */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        <Image
          src="/memorial/portao.webp"
          alt="Portão do Memorial da Paz ao fim de uma alameda de palmeiras."
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Véu verde: a foto é de sol forte, e sem ele o logotipo dourado
            desaparece no céu claro. Em 0.72 apagava as palmeiras junto — a
            alameda é o assunto da página e precisa continuar legível. */}
        <div aria-hidden className="absolute inset-0 bg-[var(--mata)]/58" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[var(--mata)] to-transparent"
        />

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <div data-surge className="w-[min(78vw,26rem)]">
            <Image
              src="/memorial/logo.png"
              alt="Memorial da Paz — Cemitério Ecumênico Luterano"
              width={818}
              height={402}
              priority
              className="h-auto w-full"
            />
          </div>

          <p
            data-surge
            className="mp-inscricao mt-12 text-[10px] text-[var(--dourado-suave)] md:text-[11px]"
          >
            {ABERTURA.local}
          </p>

          <p
            data-surge
            className="mp-display mt-8 max-w-xl text-[clamp(1.15rem,2.4vw,1.6rem)] text-[var(--clara)]/75"
          >
            {ABERTURA.frase}
          </p>
        </div>

        {/* Início da alameda: a linha nasce na base da abertura. */}
        <div
          aria-hidden
          className="absolute bottom-0 left-1/2 h-24 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-[var(--dourado)]/60"
        />
      </section>

      {/* ==================== O CAMINHO ==================== */}
      <div data-caminho className="relative">
        {/* A faixa do meio do caminho. Fica atrás de tudo (z-0) e cresce com a
            rolagem; `origin-top` para se desenhar de cima para baixo. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-px -translate-x-1/2"
        >
          <div
            data-alameda
            className="h-full w-full origin-top bg-gradient-to-b from-[var(--dourado)]/60 via-[var(--dourado)]/25 to-transparent"
          />
        </div>

        {ESTACOES.map((e, i) => {
          const invertido = i % 2 === 1;
          return (
            <section
              key={e.id}
              id={e.id}
              className="relative z-10 px-5 py-28 md:px-10 md:py-40"
            >
              <div
                className={`mx-auto flex max-w-6xl flex-col gap-12 lg:items-center lg:gap-20 ${
                  invertido ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                <div
                  data-cortina
                  className="relative aspect-[4/3] w-full shrink-0 overflow-hidden lg:w-[52%]"
                >
                  <Image
                    src={e.foto}
                    alt={e.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover"
                  />
                </div>

                <div className="lg:flex-1">
                  <div data-surge className="flex items-baseline gap-5">
                    <span className="mp-inscricao text-[9px] text-[var(--dourado)]/60">
                      {e.n}
                    </span>
                    <span className="mp-inscricao text-[9px] text-[var(--dourado)]">
                      {e.rotulo}
                    </span>
                  </div>

                  <h2
                    data-surge
                    className="mp-display mt-7 text-[clamp(2rem,5vw,3.6rem)]"
                  >
                    {e.titulo}
                  </h2>

                  <p
                    data-surge
                    className="mt-8 max-w-md text-[16px] leading-[1.7] text-[var(--clara)]/65 md:text-[17px]"
                  >
                    {e.texto}
                  </p>
                </div>
              </div>
            </section>
          );
        })}

        {/* ==================== ONDE FICA ==================== */}
        <section
          id="onde"
          className="relative z-10 px-5 py-28 md:px-10 md:py-40"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
            <div className="lg:flex-1">
              <p
                data-surge
                className="mp-inscricao text-[9px] text-[var(--dourado)]"
              >
                {ONDE.rotulo}
              </p>

              <h2
                data-surge
                className="mp-display mt-7 text-[clamp(2rem,5vw,3.6rem)]"
              >
                {ONDE.titulo}
              </h2>

              <p
                data-surge
                className="mt-8 max-w-md text-[16px] leading-[1.7] text-[var(--clara)]/65 md:text-[17px]"
              >
                {ONDE.texto}
              </p>

              <a
                data-surge
                href={CONTATO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex w-fit items-center gap-3 border border-[var(--dourado)]/45 px-6 py-3.5 text-[var(--dourado-suave)] transition-colors hover:border-[var(--dourado)] hover:text-[var(--dourado)]"
              >
                <span className="mp-inscricao text-[9px]">
                  {CONTATO.endereco} · {CONTATO.cidade}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>

            <div
              data-cortina
              className="relative aspect-[4/5] w-full shrink-0 overflow-hidden lg:w-[42%]"
            >
              <Image
                src={ONDE.foto}
                alt={ONDE.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </div>

      {/* ==================== CONTATO ==================== */}
      <section className="border-t border-[var(--dourado)]/15 px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-6xl">
          <p
            data-surge
            className="mp-inscricao text-[9px] text-[var(--dourado)]"
          >
            Contato
          </p>

          <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <a
                data-surge
                href={CONTATO.tel0800Href}
                className="mp-display block w-fit text-[clamp(2rem,7vw,4.5rem)] leading-none transition-colors hover:text-[var(--dourado)]"
              >
                {CONTATO.tel0800}
              </a>
              <a
                data-surge
                href={CONTATO.centralHref}
                className="mp-inscricao mt-6 block w-fit text-[9px] text-[var(--clara)]/50 transition-colors hover:text-[var(--dourado)]"
              >
                Central {CONTATO.central}
              </a>
            </div>

            <Link
              data-surge
              href="/funeraria"
              className="inline-flex w-fit items-center gap-3 border border-[var(--dourado)]/45 px-6 py-3.5 text-[var(--dourado-suave)] transition-colors hover:border-[var(--dourado)] hover:text-[var(--dourado)]"
            >
              <span className="mp-inscricao text-[9px]">Funerária Costa</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-20 border-t border-[var(--dourado)]/15 pt-10">
            <GrupoCostaFooter atual="/memorial" className="text-[var(--clara)]/70" />
          </div>
        </div>
      </section>
    </div>
  );
}
