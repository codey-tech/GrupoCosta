"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { whatsappLink, WHATSAPP_FUNERARIA } from "@/lib/whatsapp";
import { COROAS, FITA_MAX, mensagemCoroa } from "./content";
import s from "./funeraria.module.css";

/**
 * Compositor de coroa.
 *
 * A pessoa escolhe a coroa do catálogo, escreve a frase da fita e vê a fita
 * sobre a foto antes de mandar. O pedido não passa por servidor nenhum: vira
 * uma mensagem pronta no WhatsApp da Funerária, que é quem responde.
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
  const href = whatsappLink(
    mensagemCoroa({
      coroa: coroa.nome,
      homenageado: homenageado.trim(),
      frase: frase.trim(),
      remetente: remetente.trim(),
    }),
    WHATSAPP_FUNERARIA
  );

  return (
    <div className={s.coroas}>
      <figure className={s.coroaPalco} aria-live="polite">
        {COROAS.map((c, i) => (
          <Image
            key={c.src}
            src={c.src}
            alt={i === indice ? `Coroa de ${c.nome}, do catálogo da Funerária Costa.` : ""}
            width={600}
            height={720}
            sizes="(min-width: 1024px) 34vw, 80vw"
            className={s.coroaFoto}
            data-ativa={i === indice || undefined}
          />
        ))}
        {/* A fita: prévia do que vai escrito. Some quando não há frase, em
            vez de mostrar um texto de exemplo que alguém poderia mandar. */}
        <div className={s.fita} data-vazia={!frase.trim() || undefined}>
          <span>{frase.trim() || "A frase da fita aparece aqui"}</span>
          {remetente.trim() && <small>{remetente.trim()}</small>}
        </div>
        <figcaption className={s.coroaNome}>
          Coroa de <em>{coroa.nome}</em>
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
          <legend className={s.rotulo}>Escolha a coroa</legend>
          {COROAS.map((c, i) => (
            <label key={c.nome} className={s.coroaOpcao}>
              <input
                type="radio"
                name={`${id}-coroa`}
                checked={i === indice}
                onChange={() => setIndice(i)}
              />
              <span>{c.nome}</span>
            </label>
          ))}
        </fieldset>

        <label className={s.campo}>
          <span className={s.rotulo}>Em homenagem a</span>
          <input
            type="text"
            value={homenageado}
            onChange={(e) => setHomenageado(e.target.value)}
            autoComplete="off"
            maxLength={80}
          />
        </label>

        <label className={s.campo}>
          <span className={s.rotulo}>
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
          <span className={s.rotulo}>Quem envia</span>
          <input
            type="text"
            value={remetente}
            onChange={(e) => setRemetente(e.target.value)}
            autoComplete="off"
            maxLength={60}
          />
        </label>

        <button type="submit" className={s.botaoClaro}>
          Enviar pedido pelo WhatsApp
        </button>
        <p className={s.nota}>
          Abre uma conversa no WhatsApp da Funerária com o pedido já escrito.
          Nada é enviado antes de você tocar em enviar lá.
        </p>
      </form>
    </div>
  );
}
