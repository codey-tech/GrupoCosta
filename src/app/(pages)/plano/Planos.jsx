"use client";

import {
  LINHAS_COMPARACAO,
  PLANOS,
  PLANO_FOCO,
  TAXA_ADESAO,
  argumentoFoco,
} from "./content";
import { useAdesao } from "./Adesao";
import s from "./plano.module.css";

/**
 * Os três planos lado a lado, com as mesmas linhas na mesma ordem — dá para
 * ler na horizontal e ver a diferença. O Esmeralda é o "Mais escolhido" (já
 * estava assim no material) e é o plano que a empresa quer vender: fica no
 * meio, maior, primeiro no celular, com o argumento contra o Topázio. O plano que o "Monte sua família" indicar ganha
 * um contorno e o selo "Indicado para você".
 */
export default function Planos() {
  const { indicado, abrir } = useAdesao();
  const foco = argumentoFoco();

  return (
    <>
      <p className={s.taxa}>
        <span aria-hidden="true">i</span>
        Taxa de adesão de {TAXA_ADESAO.valor} + proporcional ao mês na abertura.
      </p>
      <div className={s.planos}>
        {PLANOS.map((p) => (
          <article
            key={p.id}
            data-plano
            data-destaque={p.destaque || undefined}
            data-foco={p.id === PLANO_FOCO || undefined}
            data-indicado={indicado === p.id || undefined}
            className={s.plano}
          >
            <header className={s.planoTopo}>
              <div className={s.selos}>
                {p.destaque && (
                  <span className={s.seloPlano}>Mais escolhido</span>
                )}
                {indicado === p.id && (
                  <span className={`${s.seloPlano} ${s.seloIndicado}`}>
                    Indicado para você
                  </span>
                )}
              </div>
              <h3>
                Plano <em>{p.nome}</em>
              </h3>
              <p>{p.resumo}</p>
            </header>
            <p className={s.preco}>
              <small>R$</small>
              <strong>{p.preco}</strong>
              <small>/mês</small>
            </p>
            {p.id === PLANO_FOCO && (
              <p className={s.argumento}>
                Só R$ {foco.diferenca} a mais que o Topázio
              </p>
            )}
            <dl className={s.linhas}>
              {LINHAS_COMPARACAO.map((l) => (
                <div key={l.chave}>
                  <dt>{l.rotulo}</dt>
                  <dd>
                    {p.comparaveis[l.chave]}
                    {l.detalhe && <small>{p.comparaveis[l.detalhe]}</small>}
                  </dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              className={s.planoBotao}
              onClick={() => abrir(p.id)}
            >
              Quero o {p.nome}
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
