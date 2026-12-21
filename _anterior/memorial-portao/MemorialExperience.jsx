"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import { ABERTURA, CONTATO, ESTACOES, ONDE, PORTAO } from "./content";
import s from "./memorial.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Memorial da Paz — "O portão".
 *
 * A foto do portão já é a página: uma alameda de palmeiras que leva a um
 * portão aberto. A rolagem caminha até ele e atravessa — a abertura do
 * portão vira uma janela que cresce até ocupar a tela, e do outro lado está
 * o Memorial.
 *
 * Por que a janela é recortada por clip-path calculado, e não uma segunda
 * imagem escalada junto com a primeira: escalada, a foto de dentro chegaria à
 * tela cheia 5–7× ampliada e borrada. Recortada, ela fica sempre no tamanho
 * da tela, nítida, e só a moldura cresce.
 */
export default function MemorialExperience() {
  const raiz = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        // O CSS desfaz o palco grudado: a foto e o lado de dentro ficam um
        // embaixo do outro, parados.
        return;
      }

      const palco = raiz.current.querySelector("[data-palco]");
      const foto = raiz.current.querySelector("[data-foto]");
      const janela = raiz.current.querySelector("[data-janela]");
      const dentro = raiz.current.querySelector("[data-dentro]");
      const abertura = raiz.current.querySelectorAll("[data-abertura]");
      const frase = raiz.current.querySelector("[data-frase]");

      // Geometria recalculada a cada refresh (resize, rotação do celular).
      let g = null;
      const medir = () => {
        const W = palco.clientWidth;
        const H = palco.clientHeight;
        const k = Math.max(W / PORTAO.largura, H / PORTAO.altura);
        const ox = (W - PORTAO.largura * k) * PORTAO.foco.x;
        const oy = (H - PORTAO.altura * k) * PORTAO.foco.y;
        const a = PORTAO.abertura;
        const gw = a.w * k;
        const gh = a.h * k;
        const cx = ox + (a.x + a.w / 2) * k;
        const cy = oy + (a.y + a.h / 2) * k;
        // Escala em que a abertura cobre a tela inteira, a partir do centro
        // dela (que não está no centro da tela).
        const fim =
          Math.max(
            (2 * Math.max(cx, W - cx)) / gw,
            (2 * Math.max(cy, H - cy)) / gh
          ) * 1.02;
        g = { W, H, gw, gh, cx, cy, fim };
        foto.style.transformOrigin = `${cx}px ${cy}px`;
      };

      const desenhar = (p) => {
        if (!g) medir();
        // Escala geométrica: s = fim^p dá velocidade aparente constante —
        // linear, o começo se arrasta e o fim dispara.
        const sc = Math.pow(g.fim, p);
        foto.style.transform = `scale(${sc})`;
        const l = g.cx - (g.gw * sc) / 2;
        const t = g.cy - (g.gh * sc) / 2;
        const r = g.W - (g.cx + (g.gw * sc) / 2);
        const b = g.H - (g.cy + (g.gh * sc) / 2);
        janela.style.clipPath = `inset(${Math.max(t, 0)}px ${Math.max(r, 0)}px ${Math.max(b, 0)}px ${Math.max(l, 0)}px)`;
        // Do lado de dentro, a foto recua um pouco: dá profundidade à
        // travessia sem precisar ampliar nada.
        dentro.style.transform = `scale(${1.18 - 0.18 * p})`;
        // Parada no topo, a abertura mostra a própria foto (as árvores
        // atrás do portão); o lado de dentro aparece quando a caminhada
        // começa. Escondida com `visibility`, a foto de dentro também deixa
        // de contar como maior elemento da primeira tela (LCP).
        janela.style.visibility = p > 0.002 ? "visible" : "hidden";
        janela.style.opacity = String(Math.min(p / 0.04, 1));
      };

      const estado = { p: 0 };
      desenhar(0);

      gsap.to(estado, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-portal]",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onRefresh: () => {
            medir();
            desenhar(estado.p);
          },
        },
        onUpdate: () => desenhar(estado.p),
      });

      // O texto da abertura sai antes de o portão chegar perto.
      gsap.to(abertura, {
        opacity: 0,
        y: -24,
        ease: "none",
        stagger: 0.04,
        scrollTrigger: {
          trigger: "[data-portal]",
          start: "top top",
          end: "18% top",
          scrub: true,
        },
      });

      // Do outro lado, a frase do cliente.
      gsap.fromTo(
        frase,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-portal]",
            start: "62% bottom",
            end: "86% bottom",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray("[data-revela]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 32,
          duration: 1.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // A linha do endereço se desenha como o caminho até o portão.
      gsap.fromTo(
        "[data-traco]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#onde",
            start: "top 75%",
            end: "top 30%",
            scrub: true,
          },
        }
      );
    },
    { scope: raiz }
  );

  const [administracao, lugar] = ESTACOES;

  return (
    <LenisProvider>
      <main ref={raiz} className={s.raiz}>
        <Link href="/" className={s.voltar}>
          ← Grupo Costa
        </Link>

        {/* ================= O PORTÃO ================= */}
        <section data-portal className={s.portal} aria-label="Entrada">
          <div data-palco className={s.palco}>
            <div data-foto className={s.foto}>
              <Image
                src={PORTAO.foto}
                alt={PORTAO.alt}
                fill
                priority
                sizes="100vw"
                style={{
                  objectPosition: `${PORTAO.foco.x * 100}% ${PORTAO.foco.y * 100}%`,
                }}
              />
            </div>
            <div className={s.ceu} aria-hidden="true" />

            <div className={s.abertura}>
              <Image
                data-abertura
                src="/memorial/logo.png"
                alt={`${ABERTURA.marca} — ${ABERTURA.descritivo}`}
                width={818}
                height={402}
                priority
                className={s.logo}
              />
              <p data-abertura className={s.local}>
                {ABERTURA.local}
              </p>
              <p data-abertura className={s.dica}>
                Role para entrar
              </p>
            </div>

            {/* A janela: começa do tamanho exato da abertura do portão. */}
            <div data-janela className={s.janela}>
              <div data-dentro className={s.dentro}>
                {/* Começa escondida atrás do portão: baixa depois da foto da
                    alameda, que é o que aparece primeiro (LCP). */}
                <Image
                  src={lugar.foto}
                  alt={lugar.alt}
                  fill
                  sizes="100vw"
                  fetchPriority="low"
                />
              </div>
              <div className={s.dentroVeu} aria-hidden="true" />
              <p data-frase className={s.frase}>
                {ABERTURA.frase}
              </p>
            </div>
          </div>
        </section>

        {/* ================= DESDE 2018 ================= */}
        <section className={s.secao}>
          <p data-revela className={s.inscricao}>
            {administracao.rotulo}
          </p>
          <p data-revela className={s.ano} aria-label="2018">
            2018
          </p>
          <p data-revela className={s.texto}>
            {administracao.texto}
          </p>
        </section>

        {/* ================= ONDE FICA ================= */}
        <section id="onde" className={`${s.secao} ${s.onde}`}>
          <div data-revela className={s.ondeFoto}>
            <Image
              src={ONDE.foto}
              alt={ONDE.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div className={s.ondeTexto}>
            <p data-revela className={s.inscricao}>
              {ONDE.rotulo}
            </p>
            <h2 data-revela className={s.endereco}>
              {CONTATO.endereco}
            </h2>
            <span data-traco className={s.traco} aria-hidden="true" />
            <p data-revela className={s.texto}>
              {ONDE.texto}
            </p>
            <a
              data-revela
              href={CONTATO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={s.botao}
            >
              Como chegar
            </a>

            {/* O Memorial não tem linha própria confirmada: atende pela
                central do grupo e pelo 0800. Não invente número. */}
            <dl data-revela className={s.contatos}>
              <div>
                <dt>Atendimento 24 horas</dt>
                <dd>
                  <a href={CONTATO.tel0800Href}>{CONTATO.tel0800}</a>
                </dd>
              </div>
              <div>
                <dt>Central do Grupo Costa</dt>
                <dd>
                  <a href={CONTATO.centralHref}>{CONTATO.central}</a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={s.irma}>
          <p className={s.inscricao}>Também do Grupo Costa</p>
          <Link href="/funeraria" className={s.irmaLink}>
            Funerária Costa →
          </Link>
        </section>

        <footer className={s.rodape}>
          <GrupoCostaFooter atual="/memorial" />
        </footer>
      </main>
    </LenisProvider>
  );
}
