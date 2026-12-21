import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import { PAGE_METADATA } from "@/lib/seo/config";
import { memorias4PatasSchema } from "@/lib/schema";
import { Marca } from "../funeraria/Marca";
import Memorias4PatasExperience from "./Memorias4PatasExperience";
import Nome from "./Nome";
import { gerarPontos } from "./pontos";
import {
  CONTATO,
  DESCRITIVO,
  FOTOS,
  FOTOS_APROVADAS,
  FRASE,
  MARCA,
  TEXTO,
} from "./content";
import s from "./patas.module.css";

export const metadata = PAGE_METADATA.memorias4Patas;

const PONTOS = gerarPontos();

// A frase do serviço, partida onde ela mesma vira: antes e depois da vírgula.
const [FRASE_ANTES, FRASE_DEPOIS] = FRASE.split(", ");
// O texto tem duas metades ligadas por travessão; cada uma ganha o seu corpo.
const [TEXTO_AMOR, TEXTO_CUIDADO] = TEXTO.split(" — ");
// "Funerária Costa" vira link para a página da Funerária.
const [DESCRITIVO_ANTES] = DESCRITIVO.split("Funerária Costa");

function Pata({ className = "" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="currentColor">
        <ellipse cx="32" cy="42" rx="13" ry="10.5" />
        <ellipse cx="17" cy="27" rx="4.6" ry="6.2" transform="rotate(-22 17 27)" />
        <ellipse cx="26.5" cy="18.5" rx="5" ry="6.6" transform="rotate(-7 26.5 18.5)" />
        <ellipse cx="37.5" cy="18.5" rx="5" ry="6.6" transform="rotate(7 37.5 18.5)" />
        <ellipse cx="47" cy="27" rx="4.6" ry="6.2" transform="rotate(22 47 27)" />
      </g>
    </svg>
  );
}

/**
 * Memórias de 4 Patas — "Memória".
 *
 * A página desenha a própria frase do serviço: "Porque o amor não tem fim,
 * ele se transforma em memória." Uma pegada feita de pontos de luz caramelo,
 * no papel creme; com a rolagem, a tarde vira noite, os pontos se soltam e
 * sobem até virar um céu de lembranças. Depois, um nome: quem escreve o nome
 * do companheiro vê o nome escrito e manda a mensagem já com ele.
 *
 * Paleta herdada: creme, cacau e caramelo. Fraunces para o que é afeto,
 * Geist para o que é informação. Sem fotos: as das urnas pet ainda não foram
 * aprovadas (FOTOS_APROVADAS).
 *
 * Componente de SERVIDOR. Hidratam só a casca (GSAP) e o campo do nome.
 */
export default function Memorias4PatasPage() {
  return (
    <>
      <JsonLd data={memorias4PatasSchema} />

      <div className="sr-only">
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

      <Memorias4PatasExperience className={s.raiz}>
        <header className={s.topo} data-topo>
          <Link href="/memorias-4-patas" className={s.topoMarca}>
            <Pata className={s.topoPata} />
            <span>{MARCA}</span>
          </Link>
          <a
            href={CONTATO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={s.topoWhats}
          >
            Falar com a equipe
          </a>
        </header>

        {/* ---------- A frase, desenhada ---------- */}
        <section className={s.palco} data-palco aria-labelledby="titulo">
          <div className={s.quadro} data-quadro>
            {/* Tarde, depois noite: duas camadas. Creme misturado direto com
                cacau passa por um cinza morto no meio do caminho. */}
            <div className={s.tarde} data-tarde aria-hidden="true" />
            <div className={s.noite} data-noite aria-hidden="true" />

            {/* Os pontos vão em três grupos: um parado e dois que cintilam,
                cada grupo com UMA animação de opacidade. Uma animação por
                ponto (126) travava a hidratação no celular. */}
            <div className={s.pegada} aria-hidden="true">
              {[0, 1, 2].map((g) => (
                <div key={g} className={s.grupo} data-g={g}>
                  {PONTOS.map((p, i) =>
                    i % 3 !== g ? null : (
                      <span
                        key={i}
                        className={s.ponto}
                        data-ponto
                        data-dx={p.dx}
                        data-dy={p.dy}
                        data-e={p.e}
                        data-o={p.o}
                        style={{
                          left: `${p.x}%`,
                          top: `${p.y}%`,
                          width: `${p.t}%`,
                        }}
                      />
                    ),
                  )}
                </div>
              ))}
            </div>

            <div className={s.textos}>
              <h1 id="titulo" className={s.marcaHero}>
                {MARCA}
                <span> · cremação pet</span>
              </h1>
              {/* A entrada por CSS fica no <span>; o GSAP mexe no <p>. No
                  mesmo elemento, o GSAP gravava a opacidade 0 do meio da
                  animação como ponto de partida e a frase sumia. */}
              <p className={s.antes} data-antes>
                <span>{FRASE_ANTES},</span>
              </p>
              <p className={s.depois} data-depois>
                {FRASE_DEPOIS.replace(/memória\.$/, "")}
                <em>memória.</em>
              </p>
            </div>

            <p className={s.role} data-role aria-hidden="true">
              <span />
              Role devagar
            </p>
          </div>
        </section>

        {/* ---------- O serviço ---------- */}
        <section className={s.servico}>
          <p className={s.descritivo} data-revela>
            {DESCRITIVO_ANTES}
            <Link href="/funeraria">Funerária Costa</Link>.
          </p>
          <p className={s.amor} data-revela>
            {TEXTO_AMOR}
          </p>
          <p className={s.cuidado} data-revela>
            {TEXTO_CUIDADO}
          </p>

          {FOTOS_APROVADAS && (
            <div className={s.fotos}>
              {FOTOS.map((f) => (
                <div key={f.src} className={s.foto} data-revela>
                  <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 40vw, 90vw" />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ---------- Um nome ---------- */}
        <section className={s.contato} id="contato">
          <Nome />
        </section>

        {/* ---------- De onde vem ---------- */}
        <footer className={s.rodape}>
          <Link href="/funeraria" className={s.irma}>
            <span className={s.irmaRotulo}>Um serviço da</span>
            <Marca className={s.irmaMarca} />
            <span className={s.irmaLink}>
              Conhecer a Funerária <span aria-hidden="true">→</span>
            </span>
          </Link>
          <GrupoCostaFooter atual="/memorias-4-patas" />
        </footer>
      </Memorias4PatasExperience>
    </>
  );
}
