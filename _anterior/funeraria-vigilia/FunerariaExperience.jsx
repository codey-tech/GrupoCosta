"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import Vela from "./Vela";
import Coroas from "./Coroas";
import {
  APRESENTACAO,
  ATENDIMENTO_24H,
  CONTATO,
  CUIDADOS,
  ESTRUTURAS,
  FRASE_MARCA,
  MEMORIAIS,
  SECOES,
  UNIDADES,
} from "./content";
import s from "./funeraria.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Funerária Costa — "Vigília".
 *
 * A página é uma noite. Uma vela acende no hero, desce para a margem e vai
 * queimando enquanto a leitura avança; as fotos não aparecem, são iluminadas.
 * Perto do fim a noite clareia até virar papel, a vela apaga, e o que fica à
 * luz do dia é o contato. O "24 horas" do catálogo vira a forma da página.
 *
 * Sem preloader: quem chega aqui pode estar procurando o telefone com pressa.
 * O 0800 está na primeira tela e no topo fixo, sempre.
 */
export default function FunerariaExperience() {
  const raiz = useRef(null);
  const velaEstado = useRef({ queima: 0, apagar: 0, visivel: true });
  const heroLuz = useRef(null);

  useGSAP(
    () => {
      const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const estado = velaEstado.current;

      // Com movimento reduzido: tudo visível e parado. A vela fica acesa no
      // hero e não acompanha a página; o amanhecer já começa claro.
      if (reduzido) {
        gsap.set("[data-luz]", { "--r": "140%" });
        gsap.set("[data-palavra], [data-acende]", { opacity: 1 });
        gsap.set("[data-papel], [data-sol], [data-manha]", { opacity: 1 });
        gsap.set("[data-ceu]", { "--dia": 1 });
        return;
      }

      const mm = gsap.matchMedia();

      // ---- A vela sai do hero e vai para a margem ----
      mm.add("(min-width: 768px)", () => {
        gsap.to("[data-vela]", {
          x: () => -(window.innerWidth / 2 - Math.max(64, window.innerWidth * 0.055)),
          scale: 0.34,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom 35%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
      // No celular não há margem livre: a vela fica no hero e some com ele.
      mm.add("(max-width: 767px)", () => {
        gsap.to("[data-vela]", {
          autoAlpha: 0,
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "40% top",
            end: "bottom top",
            scrub: true,
            onLeave: () => (estado.visivel = false),
            onEnterBack: () => (estado.visivel = true),
          },
        });
      });

      // Queima: do fim do hero até o amanhecer.
      ScrollTrigger.create({
        trigger: "#funeraria",
        start: "top bottom",
        endTrigger: "#amanhecer",
        end: "top top",
        onUpdate: (st) => (estado.queima = st.progress),
      });

      // ---- Hero: entrada curta, sem cortina ----
      gsap.from("[data-hero-in]", {
        opacity: 0,
        y: 18,
        duration: 1.1,
        ease: "power2.out",
        stagger: 0.09,
        delay: 0.1,
      });

      // ---- Apresentação: as palavras acendem com a passagem da luz ----
      gsap.fromTo(
        "[data-palavra]",
        { opacity: 0.3 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.04,
          scrollTrigger: {
            trigger: "#funeraria [data-texto]",
            start: "top 78%",
            end: "bottom 45%",
            scrub: 0.4,
          },
        }
      );

      // ---- Serviços: cada linha acende ao passar pelo meio da tela ----
      gsap.utils.toArray("[data-acende]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.3 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "top 52%",
              scrub: 0.3,
            },
          }
        );
      });

      // ---- Fotos iluminadas ----
      // A sombra é um gradiente radial cujo raio abre com a rolagem: a foto
      // não "aparece", a luz chega até ela.
      gsap.utils.toArray("[data-luz]").forEach((el) => {
        gsap.fromTo(
          el,
          { "--r": "0%" },
          {
            "--r": "140%",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "center 45%",
              scrub: 0.5,
            },
          }
        );
      });

      // Revelações de bloco: tocam e voltam (quem sobe encontra o estado
      // inicial de novo, não uma página parada).
      gsap.utils.toArray("[data-revela]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // ---- Amanhecer ----
      // A seção é alta, com um palco grudado. A noite vira papel, o sol sobe
      // por trás do texto e a vela apaga no meio do caminho.
      // Começa quando a seção ainda está entrando (top 60%), para não haver
      // uma tela inteira de noite vazia antes de o céu mudar.
      const amanhecer = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#amanhecer",
          start: "top 60%",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (st) => {
            estado.apagar = gsap.utils.clamp(0, 1, (st.progress - 0.42) / 0.22);
          },
        },
      });
      amanhecer
        .to("[data-hora-azul]", { opacity: 1, duration: 0.3 }, 0)
        .to("[data-horizonte]", { opacity: 1, duration: 0.3 }, 0.25)
        .fromTo("[data-sol]", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5 }, 0.3)
        .to("[data-papel]", { opacity: 1, duration: 0.3 }, 0.6)
        .to("[data-ceu]", { "--dia": 1, duration: 0.2 }, 0.55)
        .fromTo("[data-manha]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25, stagger: 0.08 }, 0.15);

      // No rodapé a vela sai de cena para não pousar sobre os links.
      gsap.to("[data-vela]", {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#rodape",
          start: "top bottom",
          end: "top 70%",
          scrub: true,
        },
      });

      return () => mm.revert();
    },
    { scope: raiz }
  );

  // A apresentação, quebrada em palavras para acender uma a uma.
  let n = 0;
  const paragrafos = APRESENTACAO.map((p) =>
    p.split(" ").map((palavra) => ({ palavra, k: n++ }))
  );

  return (
    <LenisProvider>
      <main ref={raiz} className={s.raiz}>
        {/* ---- Topo fixo: o 0800 nunca sai da tela ---- */}
        <header className={s.topo}>
          <Link href="/" className={s.topoMarca}>
            Funerária Costa
            <span>Grupo Costa</span>
          </Link>
          <nav aria-label="Seções da página" className={s.topoNav}>
            {SECOES.map((sec) => (
              <a key={sec.id} href={`#${sec.id}`}>
                {sec.nome}
              </a>
            ))}
          </nav>
          <a href={CONTATO.tel0800Href} className={s.topoTel}>
            <span>24h</span> {CONTATO.tel0800}
          </a>
        </header>

        {/* ---- A vela ---- */}
        {/* Duas camadas: a de fora leva o transform do GSAP (posição e
            escala da rolagem); a de dentro, a escala do CSS por tamanho de
            tela. Na mesma camada, o `scale` do CSS multiplicaria o `x` do
            GSAP e a vela nunca chegaria à margem. */}
        <div data-vela className={s.velaPalco}>
          <div className={s.velaEscala}>
            <Vela estadoRef={velaEstado} brilhoRef={heroLuz} />
          </div>
        </div>

        {/* ================= HERO ================= */}
        <section id="hero" className={s.hero}>
          <div ref={heroLuz} className={s.heroLuz} aria-hidden="true" />
          <p data-hero-in className={s.heroLocal}>
            Taquari · Tabaí — RS
          </p>
          {/* O título não entra animado: é o maior elemento da primeira tela
              (LCP), e esconder ele atrasa a métrica inteira. */}
          <h1 className={s.heroTitulo}>
            Funerária <em>Costa</em>
          </h1>
          <p data-hero-in className={s.heroFrase}>
            {FRASE_MARCA}
          </p>

          <div className={s.heroAcoes}>
            <a data-hero-in href={CONTATO.tel0800Href} className={s.acao}>
              <span className={s.rotulo}>Ligação gratuita · 24 horas</span>
              <strong>{CONTATO.tel0800}</strong>
            </a>
            {/* O 98121-1131 NÃO atende ligação: só WhatsApp. Nunca em tel:. */}
            <a
              data-hero-in
              href={CONTATO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${s.acao} ${s.acaoDireita}`}
            >
              <span className={s.rotulo}>Só WhatsApp · mensagens</span>
              <strong>{CONTATO.whatsappNumero}</strong>
            </a>
          </div>
        </section>

        {/* ================= A FUNERÁRIA ================= */}
        <section id="funeraria" className={s.secao}>
          <p className={s.marcador}>A Funerária</p>
          <div data-texto className={s.apresentacao}>
            {paragrafos.map((palavras, i) => (
              <p key={i}>
                {palavras.map(({ palavra, k }) => (
                  <span key={k} data-palavra>
                    {palavra}{" "}
                  </span>
                ))}
              </p>
            ))}
          </div>
          <p data-revela className={s.apresentacaoPe}>
            {ATENDIMENTO_24H}
          </p>
        </section>

        {/* ================= SERVIÇOS ================= */}
        <section id="servicos" className={s.secao}>
          <p className={s.marcador}>Serviços</p>
          <h2 data-revela className={s.titulo}>
            Contamos com uma ampla linha de serviços.
          </h2>
          <ol className={s.servicos}>
            {CUIDADOS.map((c, i) => (
              <li key={c.titulo} data-acende className={s.servico}>
                <span className={s.servicoN}>{String(i + 1).padStart(2, "0")}</span>
                <div className={s.servicoCabeca}>
                  <h3>{c.titulo}</h3>
                  <span className={s.rotulo}>{c.nota}</span>
                </div>
                <p className={s.servicoTexto}>{c.texto}</p>
                {c.foto && (
                  <div data-luz className={`${s.luz} ${s.servicoFoto}`}>
                    <Image
                      src={c.foto}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 1024px) 14vw, 40vw"
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* ================= ESTRUTURA ================= */}
        <section id="estrutura" className={s.secao}>
          <p className={s.marcador}>Estrutura</p>
          <div className={s.estrutura}>
            {ESTRUTURAS.map((e) =>
              e.src ? (
                <article key={e.n} className={s.estruturaItem} data-contain={e.contain || undefined}>
                  <div data-luz className={`${s.luz} ${s.estruturaFoto}`}>
                    <Image
                      src={e.src}
                      alt={e.alt}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                    />
                  </div>
                  <div data-revela className={s.estruturaTexto}>
                    <span className={s.rotulo}>{e.tipo}</span>
                    <h3>{e.titulo}</h3>
                    {e.texto && <p>{e.texto}</p>}
                  </div>
                </article>
              ) : (
                // Sem foto e sem descrição confirmadas: entra só o nome.
                // Não escreva aqui o que a capela "oferece".
                <article key={e.n} data-revela className={s.estruturaSo}>
                  <span className={s.rotulo}>{e.tipo}</span>
                  <h3>{e.titulo}</h3>
                </article>
              )
            )}
          </div>
        </section>

        {/* ================= COROAS ================= */}
        <section id="coroas" className={s.secao}>
          <p className={s.marcador}>Coroas</p>
          <h2 data-revela className={s.titulo}>
            Coroas com flores naturais e fita personalizada de homenagem.
          </h2>
          <Coroas />
        </section>

        {/* ================= MEMORIAIS ================= */}
        <section id="memoriais" className={s.secao}>
          <p className={s.marcador}>Também do Grupo Costa</p>
          <div className={s.memoriais}>
            {MEMORIAIS.map((m) => (
              <Link
                key={m.marca}
                href={m.href}
                data-revela
                className={s.memorial}
              >
                {m.src ? (
                  <div data-luz className={`${s.luz} ${s.memorialFoto}`}>
                    <Image src={m.src} alt={m.alt} fill sizes="(min-width: 768px) 40vw, 100vw" />
                  </div>
                ) : (
                  <div className={s.memorialMarca} aria-hidden="true">
                    <Pegada />
                  </div>
                )}
                <span className={s.rotulo}>{m.tipo}</span>
                <h3>{m.marca}</h3>
                <p>{m.texto}</p>
                <span className={s.seta}>{m.cta} →</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= AMANHECER ================= */}
        <section id="amanhecer" className={s.amanhecer}>
          <div data-ceu className={s.ceu}>
            <div data-hora-azul className={s.horaAzul} aria-hidden="true" />
            <div data-horizonte className={s.horizonte} aria-hidden="true" />
            <div data-papel className={s.papel} aria-hidden="true" />
            <div data-sol className={s.sol} aria-hidden="true" />
            <div className={s.manha}>
              <p data-manha className={s.rotulo}>
                Atendimento
              </p>
              <p data-manha className={s.manhaTitulo}>
                24 horas,
                <br />
                todos os dias.
              </p>
              <p data-manha className={s.manhaFrase}>
                {FRASE_MARCA}
              </p>
            </div>
          </div>
        </section>

        {/* ================= CONTATO (já é dia) ================= */}
        <section id="contato" className={s.contato}>
          <div className={s.contatoGrade}>
            <div>
              <p className={s.rotuloEscuro}>Para acionar o atendimento</p>
              <a href={CONTATO.tel0800Href} className={s.contatoTel}>
                {CONTATO.tel0800}
              </a>
              <p className={s.contatoNota}>
                Ligação gratuita, 24 horas por dia, todos os dias.
              </p>
              <a
                href={CONTATO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={s.contatoZap}
              >
                WhatsApp {CONTATO.whatsappNumero}
              </a>
              <p className={s.contatoNota}>
                Este número atende só por mensagem — para falar por voz, use o
                0800.
              </p>
            </div>
            <ul className={s.unidades}>
              {UNIDADES.map((u) => (
                <li key={u.cidade}>
                  <span className={s.rotuloEscuro}>{u.tipo}</span>
                  <h3>{u.cidade}</h3>
                  <p>
                    {u.endereco}
                    {u.referencia && (
                      <>
                        <br />
                        {u.referencia}
                      </>
                    )}
                  </p>
                  <a href={u.mapsHref} target="_blank" rel="noopener noreferrer">
                    Como chegar →
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <footer id="rodape" className={s.rodape}>
            <GrupoCostaFooter atual="/funeraria" />
          </footer>
        </section>
      </main>
    </LenisProvider>
  );
}

/** Marca do Memórias de 4 Patas enquanto não há foto aprovada. */
function Pegada() {
  return (
    <svg viewBox="0 0 64 64" width="72" height="72" fill="currentColor">
      <ellipse cx="32" cy="42" rx="13" ry="11" />
      <ellipse cx="15" cy="27" rx="5.5" ry="7" transform="rotate(-18 15 27)" />
      <ellipse cx="25" cy="18" rx="5.5" ry="7.5" transform="rotate(-6 25 18)" />
      <ellipse cx="39" cy="18" rx="5.5" ry="7.5" transform="rotate(6 39 18)" />
      <ellipse cx="49" cy="27" rx="5.5" ry="7" transform="rotate(18 49 27)" />
    </svg>
  );
}
