"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { whatsappLink, WHATSAPP_COROAS } from "@/lib/whatsapp";
import { COROAS, FITA_MAX, mensagemCoroa } from "./content";
import s from "./funeraria.module.css";

/**
 * Compositor de coroa.
 *
 * A pessoa escolhe a coroa do catálogo, escreve a frase da fita e vê a fita
 * atravessando a coroa — branca, letras douradas, na diagonal, como nas fotos
 * do próprio catálogo. O pedido não passa por servidor nenhum: vira uma
 * mensagem pronta no WhatsApp de Taquari, (51) 99721-1151 — o número das
 * coroas (confirmado em 22/dez/2026), não o 98121-1131 geral.
 *
 * Nada de preço nem prazo aqui — não existem em fonte alguma.
 */
export default function Coroas() {
  const [indice, setIndice] = useState(0);
  const [homenageado, setHomenageado] = useState("");
  const [frase, setFrase] = useState("");
  const [remetente, setRemetente] = useState("");
  const id = useId();

  const coroa = COROAS[indice];
  const fraseLimpa = frase.trim();
  const remetenteLimpo = remetente.trim();
  const href = whatsappLink(
    mensagemCoroa({
      coroa: coroa.nome,
      homenageado: homenageado.trim(),
      frase: fraseLimpa,
      remetente: remetenteLimpo,
    }),
    WHATSAPP_COROAS,
  );

  return (
    <div className={s.coroas}>
      <figure className={s.coroaPalco} aria-live="polite">
        <div className={s.coroaFotos}>
          {COROAS.map((c, i) => (
            <Image
              key={c.src}
              src={c.src}
              alt={
                i === indice
                  ? `Coroa de ${c.nome}, do catálogo da Funerária Costa.`
                  : ""
              }
              fill
              sizes="(min-width: 1024px) 40vw, 86vw"
              className={s.coroaFoto}
              data-ativa={i === indice || undefined}
            />
          ))}
          {/* A fita: prévia do que vai escrito. Sem frase, ela fica em
              branco — nada de texto de exemplo que alguém poderia mandar. */}
          <div className={s.fita} data-vazia={!fraseLimpa || undefined}>
            <span>{fraseLimpa}</span>
          </div>
        </div>
        <figcaption className={s.coroaLegenda}>
          <span className={s.etiqueta}>Coroa</span>
          <strong>{coroa.nome}</strong>
          {remetenteLimpo && <em>De {remetenteLimpo}</em>}
        </figcaption>
      </figure>

      <form
        className={s.coroaForm}
        onSubmit={(e) => {
          e.preventDefault();
          window.open(href, "_blank", "noopener");
        }}
      >
        <fieldset className={s.coroaLista}>
          <legend className={s.rotulo}>1. Escolha a coroa</legend>
          {COROAS.map((c, i) => (
            <label
              key={c.nome}
              className={s.coroaOpcao}
              data-ativa={i === indice || undefined}
            >
              <input
                type="radio"
                name={`${id}-coroa`}
                checked={i === indice}
                onChange={() => setIndice(i)}
              />
              <Image src={c.src} alt="" width={96} height={110} sizes="72px" />
              <span>{c.nome}</span>
            </label>
          ))}
        </fieldset>

        <p className={s.rotulo}>2. Escreva a homenagem</p>

        <label className={s.campo}>
          <span>Em homenagem a</span>
          <input
            type="text"
            value={homenageado}
            onChange={(e) => setHomenageado(e.target.value)}
            autoComplete="off"
            maxLength={80}
          />
        </label>

        <label className={s.campo}>
          <span>
            Frase da fita
            <i>
              {frase.length}/{FITA_MAX}
            </i>
          </span>
          <input
            type="text"
            value={frase}
            onChange={(e) => setFrase(e.target.value.slice(0, FITA_MAX))}
            autoComplete="off"
            maxLength={FITA_MAX}
          />
        </label>

        <label className={s.campo}>
          <span>Quem envia</span>
          <input
            type="text"
            value={remetente}
            onChange={(e) => setRemetente(e.target.value)}
            autoComplete="off"
            maxLength={60}
          />
        </label>

        <button type="submit" className={s.botaoOuro}>
          Enviar pedido pelo WhatsApp
        </button>
        <p className={s.nota}>
          Abre uma conversa no WhatsApp (51) 99721-1151 com o pedido já escrito.
          Nada é enviado antes de você tocar em enviar lá.
        </p>
      </form>
    </div>
  );
}
