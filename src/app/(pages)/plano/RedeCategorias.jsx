"use client";

import { useState } from "react";
import { REDE_CATEGORIAS } from "./content";
import s from "./plano.module.css";

/**
 * As cinco categorias da rede em abas. Lista longa em abas, e não tudo
 * aberto: são 46 nomes, e a pessoa procura um (o hospital dela, a
 * especialidade que precisa). A camada sr-only da página tem a lista toda.
 */
export default function RedeCategorias() {
  const [ativa, setAtiva] = useState(0);
  const cat = REDE_CATEGORIAS[ativa];

  return (
    <div className={s.redeAbas}>
      <div className={s.abas} role="tablist" aria-label="Categorias da rede">
        {REDE_CATEGORIAS.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            id={`aba-${c.id}`}
            aria-selected={i === ativa}
            aria-controls="rede-painel"
            className={s.aba}
            onClick={() => setAtiva(i)}
          >
            {c.titulo}
          </button>
        ))}
      </div>
      <div
        id="rede-painel"
        role="tabpanel"
        aria-labelledby={`aba-${cat.id}`}
        className={s.painel}
        key={cat.id}
      >
        <p className={s.painelResumo}>{cat.resumo}</p>
        <ul>
          {cat.itens.map((item, i) => (
            <li key={item} style={{ "--i": i }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
