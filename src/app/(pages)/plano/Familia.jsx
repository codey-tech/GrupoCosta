"use client";

import { useState } from "react";
import { MEMBROS, CONTATO, argumentoFoco, planoIndicado } from "./content";
import { useAdesao } from "./Adesao";
import Destaques from "./Destaques";
import s from "./plano.module.css";

/**
 * "Monte sua família" — o simulador.
 *
 * A pessoa conta quem vai estar no plano; um retrato da família se forma
 * na tela e o plano indicado aparece. Até 4 dependentes a indicação é o
 * Esmeralda — decisão comercial, ver PLANO_FOCO em content.js — com os
 * motivos ao lado. Quando o Topázio também serviria, ele aparece numa
 * linha discreta: a opção existe e não é escondida.
 *
 * "Quero este" abre a adesão já com os dependentes contados.
 */
const VAZIO = Object.fromEntries(MEMBROS.map((m) => [m.id, 0]));

export default function Familia() {
  const { setIndicado, abrir } = useAdesao();
  const [contagem, setContagem] = useState(VAZIO);
  const { plano, total, alternativa } = planoIndicado(contagem);
  const foco = argumentoFoco();

  const mudar = (id, delta) => {
    const m = MEMBROS.find((x) => x.id === id);
    const prox = {
      ...contagem,
      [id]: Math.max(0, Math.min(m.max, contagem[id] + delta)),
    };
    setContagem(prox);
    setIndicado(planoIndicado(prox).plano?.id ?? null);
  };

  // Retrato: você + um rosto por pessoa contada, na ordem dos membros.
  const rostos = [{ chave: "voce", rotulo: "Você", tipo: "voce" }];
  for (const m of MEMBROS) {
    for (let i = 0; i < contagem[m.id]; i++) {
      rostos.push({ chave: `${m.id}-${i}`, rotulo: m.nome, tipo: m.id });
    }
  }

  return (
    <div className={s.familia}>
      <div className={s.familiaControles}>
        {MEMBROS.map((m) => (
          <div key={m.id} className={s.membro}>
            <span className={s.membroNome}>
              {m.nome}
              {m.ampliado && <small>a partir do Esmeralda</small>}
            </span>
            <div className={s.contador}>
              <button
                type="button"
                onClick={() => mudar(m.id, -1)}
                disabled={contagem[m.id] === 0}
                aria-label={`Menos ${m.nome.toLowerCase()}`}
              >
                −
              </button>
              <output aria-live="polite">{contagem[m.id]}</output>
              <button
                type="button"
                onClick={() => mudar(m.id, 1)}
                disabled={contagem[m.id] >= m.max}
                aria-label={`Mais ${m.nome.toLowerCase()}`}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={s.familiaResultado}>
        <ul className={s.retrato} aria-label={`${total + 1} pessoas no plano`}>
          {rostos.map((r) => (
            <li
              key={r.chave}
              className={s.rosto}
              data-tipo={r.tipo}
              title={r.rotulo}
            >
              <span aria-hidden="true">{r.rotulo[0]}</span>
              <small>{r.rotulo}</small>
            </li>
          ))}
        </ul>

        <div className={s.indicacao} aria-live="polite">
          {plano ? (
            <>
              <p className={s.indicacaoRotulo}>
                {total === 0
                  ? "Só você, por enquanto"
                  : `Você + ${total} ${total === 1 ? "dependente" : "dependentes"}`}
              </p>
              <p className={s.indicacaoPlano} key={plano.id}>
                Plano <em>{plano.nome}</em>
              </p>
              <p className={s.indicacaoPreco}>
                <small>R$</small>
                {plano.preco}
                <small>/mês</small>
              </p>
              <p className={s.indicacaoNota}>
                {plano.comparaveis.pessoas} — {plano.comparaveis.pessoasDetalhe}
              </p>
              {plano.id === foco.plano.id && <Destaques argumento={foco} />}
              <button
                type="button"
                className={s.botaoRoxo}
                onClick={() => abrir(plano.id, total)}
              >
                Quero o {plano.nome}
              </button>
              {alternativa && (
                <p className={s.alternativa}>
                  Precisa só do essencial? O {alternativa.nome} cobre{" "}
                  {alternativa.comparaveis.pessoasDetalhe.toLowerCase()} por R${" "}
                  {alternativa.preco}/mês. <a href="#planos">Comparar</a>
                </p>
              )}
            </>
          ) : (
            <>
              <p className={s.indicacaoRotulo}>Você + {total} dependentes</p>
              <p className={s.indicacaoNota}>
                Mais de 6 dependentes não cabem em nenhum dos três planos. Fale
                com a central.
              </p>
              <a href={CONTATO.centralHref} className={s.botaoRoxo}>
                Central {CONTATO.central}
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
