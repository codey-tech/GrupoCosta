"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROFISSIONAIS } from "./content";
import { useEscolha } from "./Escolha";
import s from "./clinica.module.css";

/**
 * Corpo clínico como lista, não como grade.
 *
 * No desktop, a especialidade é o que se lê (é o que a pessoa procura) e o
 * retrato fica num quadro fixo à direita, trocando com uma cortina de baixo
 * para cima conforme o ponteiro passa ou a linha cruza o meio da tela. No
 * celular, a mesma lista vira cartões com foto, em rolagem lateral.
 *
 * Tocar numa linha escolhe a consulta no pedido e leva até ele.
 */
export default function CorpoClinico() {
  const { escolhido, escolher: aoEscolher } = useEscolha();
  const [ativo, setAtivo] = useState(0);
  const listaRef = useRef(null);

  // A linha que cruza o meio da tela vira a ativa (desktop, sem ponteiro
  // em cima). IntersectionObserver com faixa estreita no centro: não roda
  // nada a cada quadro.
  useEffect(() => {
    const linhas = listaRef.current?.querySelectorAll("[data-linha]");
    if (!linhas?.length) return;
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setAtivo(Number(e.target.dataset.linha));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    linhas.forEach((l) => io.observe(l));
    return () => io.disconnect();
  }, []);

  return (
    <div className={s.corpo}>
      <ol ref={listaRef} className={s.corpoLista}>
        {PROFISSIONAIS.map((p, i) => (
          <li key={p.nome}>
            <a
              href="#pedido"
              data-linha={i}
              data-ativo={ativo === i || undefined}
              data-escolhido={escolhido === i || undefined}
              className={s.corpoLinha}
              onPointerEnter={() => setAtivo(i)}
              onFocus={() => setAtivo(i)}
              onClick={() => aoEscolher(i)}
            >
              <span className={s.corpoN}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.corpoFotoCel}>
                <Image src={p.foto} alt="" fill sizes="70vw" />
              </span>
              <span className={s.corpoEsp}>{p.especialidade}</span>
              <span className={s.corpoNome}>{p.nome}</span>
              <span className={s.corpoAgendar}>
                {escolhido === i ? "Escolhido ✓" : "Agendar"}
              </span>
            </a>
          </li>
        ))}
      </ol>

      <div className={s.retrato} aria-hidden="true">
        <div className={s.retratoQuadro}>
          {PROFISSIONAIS.map((p, i) => (
            <div key={p.nome} className={s.retratoFoto} data-ativo={ativo === i || undefined}>
              <Image
                src={p.foto}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, 1px"
              />
            </div>
          ))}
        </div>
        <p className={s.retratoLegenda}>
          <span>{PROFISSIONAIS[ativo].especialidade}</span>
          {PROFISSIONAIS[ativo].nome}
        </p>
      </div>
    </div>
  );
}
