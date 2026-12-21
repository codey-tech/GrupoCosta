import JsonLd from "@/components/JsonLd";
import { PAGE_METADATA } from "@/lib/seo/config";
import { memorialSchema } from "@/lib/schema";
import MemorialExperience from "./MemorialExperience";
import { ABERTURA, ESTACOES, ONDE, CONTATO } from "./content";

export const metadata = PAGE_METADATA.memorial;

/**
 * Camada semântica.
 *
 * O texto visível é curto e entra por rolagem; aqui ele fica corrido, na ordem
 * das seções, para buscadores e leitores de tela.
 *
 * O telefone (51) 3653-3045 que existia nesta camada FOI REMOVIDO: não aparece
 * em nenhuma outra fonte do projeto e ninguém o confirmou. Enquanto o Memorial
 * não tiver linha própria, ele atende pela central e pelo 0800.
 */
export default function MemorialPage() {
  return (
    <>
      <JsonLd data={memorialSchema} />

      <div className="sr-only">
        <h1>
          {ABERTURA.marca} — {ABERTURA.descritivo} em Taquari/RS
        </h1>
        <p>{ABERTURA.frase}</p>

        {ESTACOES.map((e) => (
          <div key={e.id}>
            <h2>{e.rotulo}</h2>
            <p>{e.texto}</p>
          </div>
        ))}

        <h2>{ONDE.rotulo}</h2>
        <p>
          {ONDE.texto} Endereço: {CONTATO.endereco}, {CONTATO.cidade}.
        </p>

        <h2>Contato</h2>
        <p>
          Atendimento 24 horas pelo{" "}
          <a href={CONTATO.tel0800Href}>{CONTATO.tel0800}</a> ou pela central{" "}
          <a href={CONTATO.centralHref}>{CONTATO.central}</a>.
        </p>
      </div>

      <MemorialExperience />
    </>
  );
}
