"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import HomeNome from "./HomeNome";
import {
  ABERTURA,
  EMERGENCIA,
  EMPRESA,
  TERRITORIOS,
  UNIDADES,
} from "./home-content";
import s from "./home.module.css";

/**
 * GRUPO COSTA — página inicial. "A soleira", refeita.
 *
 * Uma tela só. Não rola. É navegação, e nada além disso.
 *
 * A tela é partida por uma costura diagonal dourada — SAÚDE em luz, LUTO em
 * sombra. Ao apontar para um lado, ele avança sobre o outro, a costura desliza
 * e o lado recuado encolhe em `scale`. Cada nome é desenhado como a página da
 * unidade o desenha (HomeNome); escolher inunda a tela com a cor da página de
 * destino, num círculo que nasce do ponto do clique, e só então navega.
 *
 * Por que dois territórios e não cinco itens soltos: quem procura plano de
 * saúde não pode cair sem aviso na funerária, e quem acabou de perder alguém
 * não deveria atravessar publicidade de consultas para achar o telefone.
 *
 * Decisões que não são estéticas (todas herdadas das versões anteriores):
 *  · Os recortes têm o MESMO número de vértices dos dois lados: o browser
 *    interpola `clip-path` numa transição de CSS pura, sem rAF.
 *  · Duas fórmulas de recorte, trocadas por `(max-width: 1023px)` — que bate
 *    com a quebra do layout em coluna no CSS. Desencontradas, a tela quebra.
 *  · No celular a costura não desliza: sem ponteiro não há "inclinar-se".
 *  · SÓ o nome é clicável (link `w-fit`); clique no vazio não navega.
 *  · O 0800 fica fora dos territórios, sempre visível, em
 *    `mix-blend-difference`.
 *  · `location.assign`, não `router.push`: as páginas montam GSAP/Lenis
 *    direito só num load completo.
 */

const COSTURA_NEUTRA = 50;
const COSTURA_ATIVA = 65;
const INCLINACAO = 7;
const FIO = 0.2;
const QUEBRA = "(max-width: 1023px)";

export default function HomeExperience() {
  const [lado, setLado] = useState(null);
  const [ativa, setAtiva] = useState(null);
  const [saindo, setSaindo] = useState(null);
  const [vertical, setVertical] = useState(false);
  const [semMovimento, setSemMovimento] = useState(false);

  useEffect(() => {
    const mqMov = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqVert = window.matchMedia(QUEBRA);
    const sincronizar = () => {
      setSemMovimento(mqMov.matches);
      setVertical(mqVert.matches);
    };
    sincronizar();
    mqMov.addEventListener("change", sincronizar);
    mqVert.addEventListener("change", sincronizar);
    return () => {
      mqMov.removeEventListener("change", sincronizar);
      mqVert.removeEventListener("change", sincronizar);
    };
  }, []);

  const porId = useMemo(
    () => Object.fromEntries(UNIDADES.map((u) => [u.id, u])),
    [],
  );

  const comPonteiro = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const costura =
    vertical || semMovimento || !lado
      ? COSTURA_NEUTRA
      : lado === "saude"
        ? COSTURA_ATIVA
        : 100 - COSTURA_ATIVA;
  const topo = costura + INCLINACAO;
  const base = costura - INCLINACAO;

  const recortes = vertical
    ? {
        saude: `polygon(0% 0%, 100% 0%, 100% ${topo}%, 0% ${base}%)`,
        luto: `polygon(0% ${base}%, 100% ${topo}%, 100% 100%, 0% 100%)`,
        fio: `polygon(0% ${base}%, 100% ${topo}%, 100% ${topo + FIO}%, 0% ${base + FIO}%)`,
      }
    : {
        saude: `polygon(0% 0%, ${topo}% 0%, ${base}% 100%, 0% 100%)`,
        luto: `polygon(${topo}% 0%, 100% 0%, 100% 100%, ${base}% 100%)`,
        fio: `polygon(${topo}% 0%, ${topo + FIO}% 0%, ${base + FIO}% 100%, ${base}% 100%)`,
      };

  const entrar = useCallback(
    (e, u) => {
      if (semMovimento) return; // o <a> nativo age
      e.preventDefault();
      const r = e.currentTarget.getBoundingClientRect();
      // Teclado (Enter) não tem coordenada: nasce do centro do nome.
      const x = e.clientX || r.left + r.width / 2;
      const y = e.clientY || r.top + r.height / 2;
      setSaindo({ cor: u.entrada, x, y });
      window.setTimeout(() => window.location.assign(u.href), 680);
    },
    [semMovimento],
  );

  return (
    <div
      className={s.tela}
      data-lado={lado || undefined}
      data-vertical={vertical || undefined}
      data-estatico={semMovimento || undefined}
      style={{ "--c": costura }}
    >
      {/* ---------- Territórios: foto e véu ---------- */}
      {TERRITORIOS.map((t) => (
        <div
          key={t.id}
          aria-hidden="true"
          className={s.territorio}
          data-t={t.id}
          style={{ clipPath: recortes[t.id === "saude" ? "saude" : "luto"] }}
        >
          <div className={s.territorioFoto}>
            <Image src={t.foto} alt="" fill priority sizes="100vw" />
          </div>
          <div className={s.veu} />
        </div>
      ))}

      <div aria-hidden="true" className={s.fio} style={{ clipPath: recortes.fio }} />

      {/* O selo corre com a costura, no meio dela. */}
      <div aria-hidden="true" className={s.selo}>
        <svg viewBox="0 0 120 120" className={s.seloAnel}>
          <defs>
            <path id="selo-circulo" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
          </defs>
          <text>
            <textPath href="#selo-circulo" textLength="285">
              {ABERTURA.grupo} · {ABERTURA.local} ·
            </textPath>
          </text>
        </svg>
        <span className={s.seloPonto} />
      </div>

      {/* ---------- Cabeçalho (atravessa a costura) ---------- */}
      <header className={s.cabeca}>
        <p className={s.grupo}>
          <span>{ABERTURA.grupo}</span>
          <span>{ABERTURA.local}</span>
        </p>
        <a href={EMERGENCIA.href} className={s.emergencia}>
          <span className={s.pulso} aria-hidden="true" />
          <span className={s.emergenciaRotulo}>{EMERGENCIA.rotulo} · </span>
          {EMERGENCIA.numero}
        </a>
      </header>

      {/* ---------- Conteúdo ---------- */}
      <div className={s.conteudo}>
        {TERRITORIOS.map((t, i) => {
          const foco = lado === t.id;
          const unidadeDoLado = ativa && t.unidades.includes(ativa);
          return (
            <section
              key={t.id}
              aria-label={t.rotulo}
              className={s.lado}
              data-t={t.id}
              data-foco={foco || undefined}
              data-recuado={(lado && !foco) || undefined}
              style={{ "--base": i === 0 ? costura : 100 - costura }}
              onMouseEnter={() => comPonteiro() && setLado(t.id)}
              onMouseMove={() => comPonteiro() && lado !== t.id && setLado(t.id)}
              onMouseLeave={() => {
                if (!comPonteiro()) return;
                setLado(null);
                setAtiva(null);
              }}
            >
              <div className={s.ladoMiolo}>
                <p className={s.rotulo}>
                  <span>{t.rotulo}</span>
                  <i aria-hidden="true" />
                </p>

                <ul className={s.lista}>
                  {t.unidades.map((id, n) => {
                    const u = porId[id];
                    return (
                      <li
                        key={id}
                        className={s.item}
                        data-menor={u.menor || undefined}
                        data-ativa={ativa === id || undefined}
                        style={{ "--n": n }}
                      >
                        <span className={s.momento} aria-hidden="true">
                          {u.momento}
                        </span>
                        <a
                          href={u.href}
                          className={s.link}
                          style={{ "--acento": u.acento }}
                          aria-label={`${u.nome} — ${u.frase}`}
                          onClick={(e) => entrar(e, u)}
                          onMouseEnter={() => comPonteiro() && setAtiva(id)}
                          onMouseLeave={() => comPonteiro() && setAtiva(null)}
                          onFocus={() => {
                            setLado(t.id);
                            setAtiva(id);
                          }}
                        >
                          <HomeNome id={id} />
                          <svg viewBox="0 0 16 16" className={s.seta} aria-hidden="true">
                            <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                          </svg>
                        </a>
                      </li>
                    );
                  })}
                </ul>

                {/* Todas as frases do lado na mesma célula: a altura fica a da
                    mais longa e a troca é só opacidade — nada salta. */}
                <div className={s.frases}>
                  {[{ id: t.id, texto: t.frase }, ...t.unidades.map((id) => ({ id, texto: porId[id].frase }))].map(
                    ({ id, texto }) => (
                      <p
                        key={id}
                        aria-hidden="true"
                        data-visivel={(unidadeDoLado ? ativa === id : id === t.id) || undefined}
                      >
                        {texto}
                      </p>
                    ),
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <p aria-hidden="true" className={s.dica}>
        {ABERTURA.dica}
      </p>

      <footer className={s.legal}>
        {EMPRESA.razaoSocial} · CNPJ {EMPRESA.cnpj}
      </footer>

      {saindo && (
        <div
          aria-hidden="true"
          className={s.saida}
          style={{
            "--x": `${saindo.x}px`,
            "--y": `${saindo.y}px`,
            background: saindo.cor,
          }}
        />
      )}
    </div>
  );
}
