"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import {
  CONTATO,
  EXAMES,
  MODALIDADES,
  PERIODOS,
  PROFISSIONAIS,
  mensagemPedido,
} from "./content";
import { useEscolha } from "./Escolha";
import s from "./clinica.module.css";

/**
 * Pedido de consulta ou exame.
 *
 * Substitui o formulário que gravava no Supabase (e que alimentava um painel
 * que ninguém olhava). Agora o pedido vira uma mensagem pronta no WhatsApp da
 * recepção, e a pessoa vê a mensagem sendo montada enquanto escolhe.
 *
 * Nada de CPF, data de nascimento ou telefone aqui: o WhatsApp já identifica
 * quem fala, e dado pessoal em link de wa.me fica no histórico do navegador.
 *
 * O profissional vem do contexto de escolha: tocar num médico do corpo
 * clínico já deixa a consulta escolhida aqui.
 */
export default function Pedido() {
  const { escolhido: profissional, escolher: aoEscolherProfissional } = useEscolha();
  const [tipo, setTipo] = useState("consulta");
  const [exame, setExame] = useState(null);
  const [modalidade, setModalidade] = useState(null);
  const [periodo, setPeriodo] = useState(null);
  const [nome, setNome] = useState("");

  const item =
    tipo === "consulta"
      ? profissional != null
        ? PROFISSIONAIS[profissional]
        : null
      : exame;

  const mensagem = mensagemPedido({
    tipo,
    item,
    modalidade,
    periodo,
    nome: nome.trim(),
  });
  const href = whatsappLink(mensagem);
  const pronto = Boolean(item);

  return (
    <div className={s.pedido}>
      <form
        className={s.pedidoForm}
        onSubmit={(e) => {
          e.preventDefault();
          if (pronto) window.open(href, "_blank", "noopener");
        }}
      >
        <div className={s.alternador} data-tipo={tipo} role="tablist" aria-label="Tipo de pedido">
          {[
            ["consulta", "Consulta"],
            ["exame", "Exame"],
          ].map(([valor, rotulo]) => (
            <button
              key={valor}
              type="button"
              role="tab"
              aria-selected={tipo === valor}
              className={s.alternadorBotao}
              onClick={() => setTipo(valor)}
            >
              {rotulo}
            </button>
          ))}
        </div>

        <fieldset className={s.grupo}>
          <legend className={s.grupoTitulo}>
            {tipo === "consulta" ? "1. Especialidade" : "1. Exame"}
          </legend>
          <div className={s.fichas}>
            {tipo === "consulta"
              ? PROFISSIONAIS.map((p, i) => (
                  <label key={p.nome} className={s.ficha}>
                    <input
                      type="radio"
                      name="item"
                      checked={profissional === i}
                      onChange={() => aoEscolherProfissional(i)}
                    />
                    <span>
                      {p.especialidade}
                      <small>{p.nome}</small>
                    </span>
                  </label>
                ))
              : EXAMES.map((e) => (
                  <label key={e} className={s.ficha}>
                    <input
                      type="radio"
                      name="item"
                      checked={exame === e}
                      onChange={() => setExame(e)}
                    />
                    <span>{e}</span>
                  </label>
                ))}
          </div>
        </fieldset>

        <fieldset className={s.grupo}>
          <legend className={s.grupoTitulo}>2. Atendimento</legend>
          <div className={s.fichas}>
            {MODALIDADES.map((m) => (
              <label key={m} className={s.ficha}>
                <input
                  type="radio"
                  name="modalidade"
                  checked={modalidade === m}
                  onChange={() => setModalidade(m)}
                />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={s.grupo}>
          <legend className={s.grupoTitulo}>3. Prefere qual período?</legend>
          <div className={s.fichas}>
            {PERIODOS.map((p) => (
              <label key={p} className={s.ficha}>
                <input
                  type="radio"
                  name="periodo"
                  checked={periodo === p}
                  onChange={() => setPeriodo(p)}
                />
                <span>{p}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={s.grupo}>
          <span className={s.grupoTitulo}>4. Seu nome</span>
          <input
            className={s.entrada}
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            maxLength={80}
            autoComplete="given-name"
            placeholder="Como podemos te chamar?"
          />
        </label>
      </form>

      {/* Prévia da conversa: é exatamente o texto que vai para o WhatsApp. */}
      <aside className={s.previa} aria-label="Prévia da mensagem">
        <p className={s.previaTopo}>
          <span className={s.previaAvatar} aria-hidden="true">
            CC
          </span>
          <span>
            Centro Clínico Costa
            <small>WhatsApp · {CONTATO.whatsappNumero}</small>
          </span>
        </p>
        <div className={s.previaConversa}>
          {/* `key` muda com o texto: o balão remonta e a entrada toca de novo,
              como mensagem nova chegando. */}
          <p key={mensagem} className={s.balao}>
            {mensagem}
          </p>
        </div>
        {/* Sem item escolhido não há link: um <a> sem href conta como link
            quebrado para buscador. Vira botão desabilitado. */}
        {pronto ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={s.previaEnviar}
          >
            Enviar pelo WhatsApp
          </a>
        ) : (
          <button type="button" disabled className={s.previaEnviar}>
            {tipo === "consulta" ? "Escolha a especialidade" : "Escolha o exame"}
          </button>
        )}
        <p className={s.previaNota}>
          Os horários disponíveis são verificados pelo WhatsApp, a partir desta mensagem.
        </p>
      </aside>
    </div>
  );
}
