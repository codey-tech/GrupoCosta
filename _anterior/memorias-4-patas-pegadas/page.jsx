import JsonLd from "@/components/JsonLd";
import { PAGE_METADATA } from "@/lib/seo/config";
import { memorias4PatasSchema } from "@/lib/schema";
import Memorias4PatasExperience from "./Memorias4PatasExperience";
import { CONTATO, DESCRITIVO, FRASE, MARCA, TEXTO } from "./content";

export const metadata = PAGE_METADATA.memorias4Patas;

export default function Memorias4PatasPage() {
  return (
    <>
      <JsonLd data={memorias4PatasSchema} />

      {/* Camada semântica: o texto visível entra por rolagem. */}
      <div className="sr-only">
        <h1>
          {MARCA} — cremação pet em Taquari/RS
        </h1>
        <p>{FRASE}</p>
        <p>
          {DESCRITIVO} {TEXTO}
        </p>
        <p>
          Fale com a equipe pelo{" "}
          <a href={CONTATO.whatsappHref}>WhatsApp {CONTATO.whatsappNumero}</a>.
          Este número atende só por mensagem.
        </p>
      </div>

      <Memorias4PatasExperience />
    </>
  );
}
