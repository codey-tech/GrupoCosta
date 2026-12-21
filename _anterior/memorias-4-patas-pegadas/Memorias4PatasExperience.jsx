"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LenisProvider from "@/app/components/LenisProvider";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import { whatsappLink } from "@/lib/whatsapp";
import {
  CONTATO,
  DESCRITIVO,
  FOTOS,
  FOTOS_APROVADAS,
  MARCA,
  TEXTO,
  mensagemPet,
} from "./content";
import s from "./patas.module.css";

gsap.registerPlugin(ScrollTrigger);

const PASSO = 120; // distância vertical entre uma pegada e a próxima (px)

/**
 * Memórias de 4 Patas — "Pegadas".
 *
 * Uma trilha de pegadas atravessa a página. Cada pegada aparece quando a
 * leitura chega nela e, depois que passa, não some: esmaece e fica — é a
 * frase do serviço ("o amor se transforma em memória") desenhada.
 *
 * No fim, uma medalha de coleira: quem escreve o nome do bicho vê o nome
 * gravado nela, e a mensagem do WhatsApp já sai com o nome.
 */
export default function Memorias4PatasExperience() {
  const raiz = useRef(null);
  const trilha = useRef(null);
  const [nome, setNome] = useState("");

  useGSAP(
    () => {
      const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const caixa = trilha.current;
      let pegadas = [];

      // A trilha depende da altura da página: monta de novo a cada refresh.
      const montar = () => {
        caixa.replaceChildren();
        const H = raiz.current.offsetHeight;
        const W = raiz.current.offsetWidth;
        const amplitude = Math.min(W * 0.3, 300);
        const inicio = window.innerHeight * 0.72;
        const fim = H - window.innerHeight * 0.6;
        pegadas = [];
        for (let y = inicio, i = 0; y < fim; y += PASSO, i++) {
          // Caminho em S suave; cada pata desloca para um lado do eixo.
          const fase = y / 520;
          const cx = W / 2 + Math.sin(fase) * amplitude;
          const dx = Math.cos(fase) * amplitude / 520; // derivada do caminho
          const angulo = (Math.atan2(1, dx) * 180) / Math.PI - 90;
          const lado = i % 2 === 0 ? -1 : 1;
          const x = cx + lado * 20;
          const el = document.createElement("span");
          el.className = s.pegada;
          el.style.left = `${x}px`;
          el.style.top = `${y}px`;
          el.style.rotate = `${180 + angulo + lado * 6}deg`;
          el.innerHTML =
            '<svg viewBox="0 0 64 64"><use href="#pata" /></svg>';
          caixa.appendChild(el);
          pegadas.push({ el, y, o: -1 });
        }
      };

      // Opacidade pela posição na tela: à frente, invisível; na linha da
      // leitura, acesa; para trás, esmaecida mas presente.
      const pintar = () => {
        const linha = window.scrollY + window.innerHeight * 0.78;
        for (const p of pegadas) {
          const d = linha - p.y; // >0: já alcançada
          let o;
          if (d < 0) o = 0;
          else if (d < 160) o = (d / 160) * 0.7;
          else o = Math.max(0.16, 0.7 - (d - 160) / 900);
          o = Math.round(o * 100) / 100;
          if (o !== p.o) {
            p.el.style.opacity = String(o);
            p.o = o;
          }
        }
      };

      montar();
      if (reduzido) {
        for (const p of pegadas) p.el.style.opacity = "0.25";
      } else {
        pintar();
        ScrollTrigger.create({
          trigger: raiz.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: pintar,
          onRefresh: () => {
            montar();
            pintar();
          },
        });

        gsap.from("[data-entra]", {
          opacity: 0,
          y: 22,
          duration: 1.2,
          ease: "power2.out",
          stagger: 0.12,
          delay: 0.15,
        });

        gsap.utils.toArray("[data-revela]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        });
      }

      return () => caixa.replaceChildren();
    },
    { scope: raiz }
  );

  const nomeLimpo = nome.trim();
  const href = whatsappLink(mensagemPet(nome), CONTATO.whatsapp);
  // Nome comprido diminui para caber na medalha, em vez de quebrar linha.
  const tamanhoNome = nomeLimpo.length > 9 ? Math.max(20, 44 - (nomeLimpo.length - 9) * 2.4) : 44;

  return (
    <LenisProvider>
      <main ref={raiz} className={s.raiz}>
        <svg width="0" height="0" className={s.oculto} aria-hidden="true">
          <symbol id="pata" viewBox="0 0 64 64">
            <ellipse cx="32" cy="42" rx="13" ry="11" />
            <ellipse cx="15" cy="27" rx="5.5" ry="7" transform="rotate(-18 15 27)" />
            <ellipse cx="25" cy="18" rx="5.5" ry="7.5" transform="rotate(-6 25 18)" />
            <ellipse cx="39" cy="18" rx="5.5" ry="7.5" transform="rotate(6 39 18)" />
            <ellipse cx="49" cy="27" rx="5.5" ry="7" transform="rotate(18 49 27)" />
          </symbol>
        </svg>
        <div ref={trilha} className={s.trilha} aria-hidden="true" />

        <header className={s.topo}>
          <Link href="/funeraria" className={s.topoVoltar}>
            ← Funerária Costa
          </Link>
          <a
            href={CONTATO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={s.topoZap}
          >
            WhatsApp
          </a>
        </header>

        {/* ================= ABERTURA ================= */}
        <section className={s.hero}>
          <p data-entra className={s.marca}>
            <svg viewBox="0 0 64 64" width="22" height="22" aria-hidden="true">
              <use href="#pata" />
            </svg>
            {MARCA}
          </p>
          <p data-entra className={s.frase}>
            Porque o amor não tem fim,
            <br />
            ele se transforma em <em>memória</em>.
          </p>
          <p data-entra className={s.descritivo}>
            {DESCRITIVO}
          </p>
        </section>

        {/* ================= O SERVIÇO ================= */}
        <section className={s.secao}>
          <p data-revela className={s.texto}>
            {TEXTO}
          </p>
          {FOTOS_APROVADAS && (
            <div className={s.fotos}>
              {FOTOS.map((f) => (
                <div key={f.src} data-revela className={s.foto}>
                  <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 30vw, 80vw" />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ================= A MEDALHA ================= */}
        <section className={s.secao}>
          <div className={s.medalhaBloco}>
            <div data-revela className={s.medalha} aria-hidden="true">
              <span className={s.argola} />
              <span className={s.disco}>
                <span
                  className={s.gravado}
                  data-vazio={!nomeLimpo || undefined}
                  style={{ fontSize: `${tamanhoNome}px` }}
                >
                  {nomeLimpo || "nome"}
                </span>
                <span className={s.discoPata}>
                  <svg viewBox="0 0 64 64" width="18" height="18">
                    <use href="#pata" />
                  </svg>
                </span>
              </span>
            </div>

            <form
              data-revela
              className={s.medalhaForm}
              onSubmit={(e) => {
                e.preventDefault();
                window.open(href, "_blank", "noopener");
              }}
            >
              <label className={s.campo}>
                <span>Como se chamava o seu companheiro?</span>
                <input
                  type="text"
                  value={nome}
                  maxLength={24}
                  onChange={(e) => setNome(e.target.value)}
                  autoComplete="off"
                  placeholder="Nome"
                />
              </label>
              <button type="submit" className={s.botao}>
                {nomeLimpo
                  ? `Falar sobre ${nomeLimpo} pelo WhatsApp`
                  : "Falar com a gente pelo WhatsApp"}
              </button>
              <p className={s.nota}>
                {/* O 98121-1131 é só WhatsApp: não atende ligação. */}
                WhatsApp {CONTATO.whatsappNumero} · atende só por mensagem. O
                nome vai junto na mensagem; nada é enviado antes de você tocar
                em enviar lá.
              </p>
            </form>
          </div>
        </section>

        <section className={s.irma}>
          <p>{MARCA} é um serviço da</p>
          <Link href="/funeraria" className={s.irmaLink}>
            Funerária Costa →
          </Link>
        </section>

        <footer className={s.rodape}>
          <GrupoCostaFooter atual="/memorias-4-patas" />
        </footer>
      </main>
    </LenisProvider>
  );
}
