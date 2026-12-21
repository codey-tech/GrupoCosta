"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { CONTATO, mensagemPet } from "./content";
import s from "./patas.module.css";

const NOME_MAX = 28;

/**
 * Um nome.
 *
 * Quem escreve o nome do companheiro vê o nome escrito, grande, e a mensagem
 * do WhatsApp sai com ele. O campo é opcional: sem nome, a mensagem é a
 * padrão da rota. Nada passa por servidor.
 */
export default function Nome() {
  const [nome, setNome] = useState("");
  const limpo = nome.trim();
  const href = whatsappLink(mensagemPet(limpo), CONTATO.whatsapp);

  return (
    <div className={s.nome}>
      <label className={s.nomeCampo}>
        <span className={s.nomeRotulo}>Qual era o nome do seu companheiro?</span>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value.slice(0, NOME_MAX))}
          maxLength={NOME_MAX}
          autoComplete="off"
          spellCheck={false}
          placeholder="Escreva aqui"
        />
      </label>

      <p className={s.nomeEscrito} aria-live="polite" data-vazio={!limpo || undefined}>
        <span key={limpo || "vazio"}>{limpo || "\u00a0"}</span>
      </p>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={s.nomeBotao}
      >
        Falar com a equipe pelo WhatsApp
      </a>
      <p className={s.nomeNota}>
        {CONTATO.whatsappNumero} · atende só por mensagem.
        {limpo
          ? " A mensagem já sai com o nome."
          : " O nome é opcional."}
      </p>
    </div>
  );
}
