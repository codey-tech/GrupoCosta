"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import Pedido from "./Pedido";
import {
  ABERTURA,
  CONTATO,
  ESTRUTURA,
  EXAMES,
  HISTORIA,
  MANIFESTO,
  PROFISSIONAIS,
} from "./content";
import s from "./clinica.module.css";

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  ["sobre", "Sobre"],
  ["estrutura", "Estrutura"],
  ["corpo-clinico", "Corpo clínico"],
  ["pedido", "Agendar"],
];

/**
 * Centro Clínico Costa.
 *
 * Mantém a identidade da página anterior — papel creme, tinta quase preta,
 * título em peso leve com a segunda linha pesada e itálica, e o recorte do
 * nome sobre a foto na seção Sobre — e troca o resto:
 *
 *  · Sem preloader de 2,2 s: era tempo morto antes de qualquer conteúdo.
 *  · O recorte do nome virou um único SVG com máscara, sem duas versões
 *    (celular/desktop) trocadas por estado React.
 *  · O formulário que gravava no Supabase virou o pedido de consulta, que
 *    monta a mensagem do WhatsApp na frente da pessoa.
 *  · Tocar num médico do corpo clínico já escolhe a consulta no pedido.
 *  · O mapa embutido do Google (≈1 MB de script) virou um link.
 */
export default function CentroClinicoExperience() {
  const raiz = useRef(null);
  const [profissional, setProfissional] = useState(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set("[data-palavra]", { opacity: 1 });
        gsap.set("[data-creme]", { opacity: 0 });
        gsap.set("[data-historia]", { opacity: 1 });
        return;
      }

      // ---- Hero ----
      // As duas linhas do título sobem por animação de CSS (.leve/.forte),
      // não por GSAP: assim começam no primeiro paint, sem esperar o JS
      // hidratar — o título é o maior elemento da tela (LCP).
      gsap.from("[data-hero-fade]", {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.08,
        delay: 0.35,
      });

      // A foto da recepção abre de moldura arredondada até sangrar a tela.
      gsap.fromTo(
        "[data-moldura]",
        { clipPath: "inset(0% 16% 0% 16% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: "[data-moldura]",
            start: "top 85%",
            end: "top 10%",
            scrub: 0.5,
          },
        }
      );
      gsap.fromTo(
        "[data-moldura] img",
        { scale: 1.18 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-moldura]",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // ---- Manifesto: palavras acendem com a rolagem ----
      gsap.fromTo(
        "[data-palavra]",
        { opacity: 0.28 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: {
            trigger: "[data-manifesto]",
            start: "top 75%",
            end: "bottom 50%",
            scrub: 0.4,
          },
        }
      );

      // ---- Sobre: o nome recortado cresce até a foto ocupar a tela ----
      const sobre = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#sobre",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      sobre
        .fromTo("[data-sobre-foto]", { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
        // O nome cresce e o papel some por baixo dele: só escalar não basta,
        // porque o centro da tela pode cair no vão entre duas letras.
        .fromTo("[data-mascara]", { scale: 1, transformOrigin: "50% 50%" }, { scale: 7, duration: 0.6, ease: "power2.in" }, 0.05)
        .to("[data-creme]", { opacity: 0, duration: 0.2 }, 0.45)
        .fromTo("[data-historia]", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.25 }, 0.68);

      // ---- Revelações ----
      gsap.utils.toArray("[data-revela]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 34,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray("[data-paralaxe]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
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

      // Corpo clínico: cartões sobem em cascata, uma vez por linha.
      ScrollTrigger.batch("[data-medico]", {
        start: "top 90%",
        onEnter: (lote) =>
          gsap.fromTo(
            lote,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }
          ),
        onLeaveBack: (lote) => gsap.to(lote, { opacity: 0, y: 50, duration: 0.4, overwrite: true }),
      });
    },
    { scope: raiz }
  );

  return (
    <LenisProvider>
      <main ref={raiz} className={s.raiz}>
        {/* ---- Topo ---- */}
        <header className={s.topo}>
          <Link href="/" aria-label="Grupo Costa — início" className={s.topoMarca}>
            <Image
              src="/logos/centroclinico.svg"
              alt="Centro Clínico Costa"
              width={175}
              height={54}
              priority
              className={s.logo}
            />
          </Link>
          <nav aria-label="Seções" className={s.topoNav}>
            {NAV.slice(0, 3).map(([id, nome]) => (
              <a key={id} href={`#${id}`}>
                {nome}
              </a>
            ))}
          </nav>
          <a href="#pedido" className={s.topoBotao}>
            Agendar consulta
          </a>
        </header>

        {/* ================= HERO ================= */}
        <section className={s.hero}>
          <p data-hero-fade className={s.selo}>
            {ABERTURA.selo}
          </p>
          <h1 className={s.heroTitulo}>
            <span className="sr-only">Centro Clínico Costa — consultas e exames em Taquari/RS. </span>
            <span className={s.linha}>
              <span className={s.leve}>
                {ABERTURA.titulo[0]}
              </span>
            </span>
            <span className={s.linha}>
              <span className={s.forte}>
                {ABERTURA.titulo[1]}
              </span>
            </span>
          </h1>
          <div data-hero-fade className={s.heroPe}>
            <p>
              Consultas e exames em Taquari. Atendemos na modalidade
              particular e pelo convênio Plano Costa.
            </p>
            <a href="#pedido" className={s.botaoEscuro}>
              Agendar pelo WhatsApp
            </a>
          </div>
        </section>

        <div data-moldura className={s.moldura}>
          <Image
            src="/clinica/clinica.webp"
            alt="Recepção do Centro Clínico Costa, com balcão curvo e iluminação embutida."
            fill
            priority
            sizes="100vw"
          />
        </div>

        {/* ================= MANIFESTO ================= */}
        <section className={s.manifestoSecao}>
          <p data-manifesto className={s.manifesto}>
            {MANIFESTO.split(" ").map((palavra, i) => (
              <span key={i} data-palavra>
                {palavra}{" "}
              </span>
            ))}
          </p>
        </section>

        {/* ================= SOBRE ================= */}
        <section id="sobre" className={s.sobre}>
          <div className={s.sobrePalco}>
            <div data-sobre-foto className={s.sobreFoto}>
              <Image
                src="/clinica/hero2.webp"
                alt="Parede da recepção com o nome Grupo Costa em relevo."
                fill
                sizes="100vw"
              />
            </div>
            {/* Papel creme com o nome vazado. Um SVG só: o texto quebra em
                linhas pela própria viewBox, que é estreita no celular. */}
            <svg className={s.sobreMascara} aria-hidden="true">
              <defs>
                <mask id="cc-nome">
                  <rect width="100%" height="100%" fill="white" />
                  <g data-mascara className={s.mascaraGrupo}>
                    <text x="50%" y="44%" textAnchor="middle" className={s.mascaraMenor}>
                      Sobre o
                    </text>
                    <text x="50%" y="58%" textAnchor="middle" className={s.mascaraMaior}>
                      Centro Clínico
                    </text>
                    <text x="50%" y="72%" textAnchor="middle" className={s.mascaraMaior}>
                      Costa
                    </text>
                  </g>
                </mask>
              </defs>
              <rect data-creme width="100%" height="100%" fill="#FDF9EE" mask="url(#cc-nome)" />
            </svg>

            <div data-historia className={s.historia}>
              <h2>Nossa história</h2>
              {HISTORIA.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className={s.integracao}>
                <span>Integração</span> Plano Costa
              </p>
            </div>
          </div>
        </section>

        {/* ================= ESTRUTURA ================= */}
        <section id="estrutura" className={s.secao}>
          <p data-revela className={s.rotulo}>
            Nossa estrutura
          </p>
          <h2 data-revela className={s.titulo}>
            Foco no paciente, <em>atendimento humanizado.</em>
          </h2>
          <div className={s.estrutura}>
            {ESTRUTURA.map((e) => (
              <article key={e.nome} className={s.estruturaItem}>
                <div className={s.estruturaFoto}>
                  <div data-paralaxe className={s.paralaxe}>
                    <Image src={e.foto} alt={e.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" />
                  </div>
                </div>
                <div data-revela className={s.estruturaTexto}>
                  <p className={s.numero}>
                    {e.n}
                    <span>{e.nome}</span>
                  </p>
                  <p>{e.texto}</p>
                </div>
              </article>
            ))}
          </div>
          <div data-revela className={s.exames}>
            <p className={s.rotulo}>Exames</p>
            <ul>
              {EXAMES.map((ex) => (
                <li key={ex}>{ex}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CORPO CLÍNICO ================= */}
        <section id="corpo-clinico" className={s.secao}>
          <p data-revela className={s.rotulo}>
            Especialistas em Taquari
          </p>
          <h2 data-revela className={s.titulo}>
            Conheça quem faz parte do <em>Centro Clínico.</em>
          </h2>
          <ul className={s.equipe}>
            {PROFISSIONAIS.map((p, i) => (
              <li key={p.nome} data-medico>
                <a
                  href="#pedido"
                  className={s.medico}
                  data-escolhido={profissional === i || undefined}
                  onClick={() => setProfissional(i)}
                >
                  <span className={s.medicoFoto}>
                    <Image
                      src={p.foto}
                      alt={p.nome}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 90vw"
                    />
                  </span>
                  <span className={s.medicoTexto}>
                    <span className={s.medicoEsp}>{p.especialidade}</span>
                    <span className={s.medicoNome}>{p.nome}</span>
                    <span className={s.medicoAcao}>Agendar →</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ================= PEDIDO ================= */}
        <section id="pedido" className={`${s.secao} ${s.pedidoSecao}`}>
          <p data-revela className={s.rotulo}>
            Agende sua consulta
          </p>
          <h2 data-revela className={s.titulo}>
            Monte o pedido, <em>a gente responde no WhatsApp.</em>
          </h2>
          <Pedido
            profissional={profissional}
            aoEscolherProfissional={setProfissional}
          />
        </section>

        {/* ================= ONDE ================= */}
        <section className={`${s.secao} ${s.onde}`}>
          <div className={s.ondeFoto}>
            <div data-paralaxe className={s.paralaxe}>
              <Image
                src="/clinica/fachada.webp"
                alt="Fachada do Centro Clínico Costa ao entardecer, com luzes acesas."
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
          <div data-revela className={s.ondeTexto}>
            <p className={s.rotulo}>Onde estamos</p>
            <h2>{CONTATO.endereco}</h2>
            <p>{CONTATO.cidade}</p>
            <div className={s.ondeAcoes}>
              <a href={CONTATO.mapsHref} target="_blank" rel="noopener noreferrer" className={s.botaoEscuro}>
                Como chegar
              </a>
              <a href={CONTATO.whatsappHref} target="_blank" rel="noopener noreferrer" className={s.botaoLinha}>
                WhatsApp {CONTATO.whatsappNumero}
              </a>
            </div>
          </div>
        </section>

        <footer className={s.rodape}>
          <GrupoCostaFooter atual="/centro-clinico" />
        </footer>
      </main>
    </LenisProvider>
  );
}
