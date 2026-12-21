import JsonLd from "@/components/JsonLd";
import { PAGE_METADATA } from "@/lib/seo/config";
import { funerariaSchema } from "@/lib/schema";
import FunerariaExperience from "./FunerariaExperience";
import {
  APRESENTACAO,
  ATENDIMENTO_24H,
  CONTATO,
  COROAS,
  CUIDADOS,
  ESTRUTURAS,
  FRASE_MARCA,
  MEMORIAIS,
  UNIDADES,
} from "./content";

export const metadata = PAGE_METADATA.funeraria;

/**
 * Camada semântica: a experiência é animada e parte do texto acende só com a
 * rolagem, então o conteúdo inteiro vive aqui em texto corrido, na ordem das
 * seções, montado do mesmo content.js (nada é escrito duas vezes).
 */
export default function FunerariaPage() {
  return (
    <>
      <JsonLd data={funerariaSchema} />

      <div className="sr-only">
        <h2>Funerária Costa — Taquari e Tabaí/RS</h2>
        <p>{FRASE_MARCA}</p>
        {APRESENTACAO.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>{ATENDIMENTO_24H}</p>

        <h2>Serviços</h2>
        <ul>
          {CUIDADOS.map((c) => (
            <li key={c.titulo}>
              {c.titulo}: {c.texto}
            </li>
          ))}
        </ul>

        <h2>Estrutura</h2>
        {ESTRUTURAS.map((e) => (
          <p key={e.n}>
            {e.titulo}
            {e.texto ? ` — ${e.texto}` : ""}
          </p>
        ))}

        <h2>Coroas</h2>
        <p>
          Coroas com flores naturais e fita personalizada de homenagem:{" "}
          {COROAS.map((c) => c.nome).join(", ")}.
        </p>

        {MEMORIAIS.map((m) => (
          <p key={m.marca}>
            <a href={m.href}>{m.marca}</a> — {m.texto}
          </p>
        ))}

        <h2>Unidades</h2>
        {UNIDADES.map((u) => (
          <p key={u.cidade}>
            {u.tipo}: {u.endereco}
            {u.referencia ? `, ${u.referencia}` : ""}, {u.cidade}/RS.
          </p>
        ))}

        <h2>Contato</h2>
        <p>
          Para acionar o atendimento, ligue gratuitamente para o{" "}
          <a href={CONTATO.tel0800Href}>{CONTATO.tel0800}</a>, 24 horas por
          dia, todos os dias. Também atendemos por mensagem no{" "}
          <a href={CONTATO.whatsappHref}>WhatsApp {CONTATO.whatsappNumero}</a>.
        </p>
      </div>

      <FunerariaExperience />
    </>
  );
}
