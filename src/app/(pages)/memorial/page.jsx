import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import { PAGE_METADATA } from "@/lib/seo/config";
import { memorialSchema } from "@/lib/schema";
import MemorialExperience from "./MemorialExperience";
import Monograma from "./Monograma";
import { ABERTURA, ALAMEDA, CONTATO, ESTACOES, ONDE } from "./content";
import s from "./memorial.module.css";

export const metadata = PAGE_METADATA.memorial;

const [ADMINISTRACAO, LUGAR] = ESTACOES;
// "Desde 2018." → o ano sozinho vira o número grande da estação.
const ANO = ADMINISTRACAO.titulo.match(/\d{4}/)[0];
// O columbário é mostrado por três nichos em arco, a mesma foto partida.
const NICHOS = [0, 1, 2];

/**
 * Memorial da Paz — "O arco".
 *
 * A forma vem do monograma do próprio logotipo: uma cruz sobre arcos. O arco
 * é a moldura de tudo — é o portão, é o nicho do columbário. Na abertura, um
 * arco pequeno no pé da tela mostra o portão lá no fim da alameda; com a
 * rolagem ele se abre até virar a tela inteira, e a frase do cliente aparece
 * sobre a alameda. Depois, o ano em que o Grupo Costa assumiu, o columbário
 * visto por três nichos, e onde fica.
 *
 * Paleta do logotipo: verde de mata, dourado, claro. Fraunces em caixa-alta
 * espaçada, como o descritivo do logotipo.
 *
 * Continua a página mais curta do site: só o que o cliente confirmou.
 * Componente de SERVIDOR; só a casca (GSAP) hidrata.
 */
export default function MemorialPage() {
  return (
    <>
      <JsonLd data={memorialSchema} />

      <div className="sr-only">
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

      <MemorialExperience className={s.raiz}>
        <header className={s.topo} data-topo>
          <Link href="/memorial" className={s.topoMarca} aria-label={ABERTURA.marca}>
            <Monograma className={s.topoMono} />
            <span>{ABERTURA.marca}</span>
          </Link>
          <a href={CONTATO.tel0800Href} className={s.topoLigar}>
            {CONTATO.tel0800}
          </a>
        </header>

        {/* ---------- O arco se abre ---------- */}
        <section className={s.palco} data-palco aria-labelledby="titulo">
          <div className={s.quadro} data-quadro>
            <div className={s.cabeca} data-cabeca>
              <Monograma className={s.mono} />
              <h1 id="titulo" className={s.marca}>
                {ABERTURA.marca}
              </h1>
              <p className={s.descritivo}>
                {ABERTURA.descritivo} · {ABERTURA.local}
              </p>
            </div>

            {/* O arco cresce por scale (uniforme, então o raio cresce junto e
                o arco continua arco); a foto dentro leva a escala inversa e
                fica parada na tela. Só transform — nenhum clip-path animado. */}
            <div className={s.arco} data-arco>
              <div className={s.alameda} data-alameda>
                <div className={s.alamedaZoom} data-alameda-zoom>
                  <Image
                    src={ALAMEDA.foto}
                    alt={ALAMEDA.alt}
                    fill
                    priority
                    sizes="(orientation: portrait) 190vh, 120vw"
                    style={{
                      objectPosition: `${ALAMEDA.foco.x * 100}% ${ALAMEDA.foco.y * 100}%`,
                    }}
                  />
                </div>
                <div className={s.veu} data-veu aria-hidden="true" />
                <p className={s.frase} data-frase>
                  {ABERTURA.frase}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Desde 2018 ---------- */}
        <section className={s.administracao}>
          <div className={s.admTexto}>
            <p className={s.rotulo} data-revela>
              {ADMINISTRACAO.n} · {ADMINISTRACAO.rotulo}
            </p>
            <p className={s.ano} aria-hidden="true" data-ano>
              {ANO.split("").map((c, i) => (
                <span key={i}>
                  <span data-digito>{c}</span>
                </span>
              ))}
            </p>
            <p className={s.admFrase} data-revela>
              {ADMINISTRACAO.texto}
            </p>
          </div>
          <figure className={s.admFoto} data-revela>
            <div className={s.admFotoImg} data-paralaxe>
              <Image
                src={ADMINISTRACAO.foto}
                alt={ADMINISTRACAO.alt}
                fill
                sizes="(min-width: 1024px) 34vw, 80vw"
              />
            </div>
          </figure>
        </section>

        {/* ---------- O lugar: três nichos ---------- */}
        <section className={s.lugar}>
          <header className={s.lugarCabeca}>
            <p className={s.rotulo} data-revela>
              {LUGAR.n} · {LUGAR.rotulo}
            </p>
            <h2 className={s.lugarTitulo} data-revela>
              {LUGAR.titulo}
            </h2>
          </header>
          <div className={s.nichos} data-nichos>
            {NICHOS.map((i) => (
              <figure
                key={i}
                className={s.nicho}
                data-nicho
                style={{ "--i": i }}
              >
                <Image
                  src={LUGAR.foto}
                  alt={i === 1 ? LUGAR.alt : ""}
                  fill
                  sizes="(min-width: 768px) 90vw, 100vw"
                  className={s.nichoImg}
                />
              </figure>
            ))}
          </div>
        </section>

        {/* ---------- Onde fica ---------- */}
        <section className={s.onde}>
          <Monograma className={s.ondeMono} />
          <p className={s.rotulo} data-revela>
            {ONDE.rotulo}
          </p>
          <h2 className={s.ondeTitulo} data-revela>
            {ONDE.titulo}
          </h2>
          <p className={s.ondeEndereco} data-revela>
            {CONTATO.endereco} · {CONTATO.cidade}
          </p>
          <a
            href={CONTATO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className={s.botaoOuro}
            data-revela
          >
            Como chegar
          </a>

          <div className={s.canais} data-revela>
            <a href={CONTATO.tel0800Href} className={s.canal}>
              <span>24 horas</span>
              <strong>{CONTATO.tel0800}</strong>
            </a>
            <a href={CONTATO.centralHref} className={s.canal}>
              <span>Central do Grupo Costa</span>
              <strong>{CONTATO.central}</strong>
            </a>
          </div>

          <footer className={s.rodape}>
            <GrupoCostaFooter atual="/memorial" />
          </footer>
        </section>
      </MemorialExperience>
    </>
  );
}
