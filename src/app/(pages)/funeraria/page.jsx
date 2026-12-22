import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import { PAGE_METADATA } from "@/lib/seo/config";
import { funerariaSchema } from "@/lib/schema";
import FunerariaExperience from "./FunerariaExperience";
import Coroas from "./Coroas";
import { Marca, Pomba } from "./Marca";
import {
  APRESENTACAO,
  ATENDIMENTO_24H,
  CONTATO,
  COROAS,
  CUIDADOS,
  ESTRUTURAS,
  FRASE_MARCA,
  IDENTIDADE,
  MEMORIAIS,
  SECOES,
  UNIDADES,
} from "./content";
import s from "./funeraria.module.css";

export const metadata = PAGE_METADATA.funeraria;

/**
 * Funerária Costa — "O post".
 *
 * A identidade vem de onde a marca já vive: a fachada e o Instagram
 * @funeraria.costa. Papel branco-acinzentado em degradê, grotesca pesada em
 * caixa-alta terminando em ponto, contralinha leve em itálico, a pomba em
 * traço e um único dourado, para o que é carinho (as coroas). O grafite da
 * placa da fachada fecha o bloco do atendimento 24h.
 *
 * Componente de SERVIDOR: todo o HTML sai pronto. A casca liga Lenis e GSAP;
 * só o compositor de coroas hidrata.
 */

function Titulo({ linhas, ponto = true, className = "", como: Tag = "h2" }) {
  return (
    <Tag data-titulo className={`${s.titulo} ${className}`}>
      {linhas.map((l, i) => (
        <span key={l} className={s.mascara}>
          <span data-linha>
            {l}
            {ponto && i === linhas.length - 1 && <i className={s.ponto}>.</i>}
          </span>
        </span>
      ))}
    </Tag>
  );
}

function Whats({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}

function Pata({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M32 34c-7 0-13 7-13 13 0 4 3 6 6 6 3 0 4.5-2 7-2s4 2 7 2c3 0 6-2 6-6 0-6-6-13-13-13Z" />
      <ellipse cx="18" cy="28" rx="4.5" ry="6" transform="rotate(-18 18 28)" />
      <ellipse cx="46" cy="28" rx="4.5" ry="6" transform="rotate(18 46 28)" />
      <ellipse cx="26" cy="17" rx="4.5" ry="6.5" transform="rotate(-6 26 17)" />
      <ellipse cx="38" cy="17" rx="4.5" ry="6.5" transform="rotate(6 38 17)" />
    </svg>
  );
}

export default function FunerariaPage() {
  const memorialCosta = ESTRUTURAS[0];
  const outrasEstruturas = ESTRUTURAS.slice(1);

  return (
    <>
      <JsonLd data={funerariaSchema} />

      {/* Camada semântica: parte do texto só acende com a rolagem, então o
          conteúdo inteiro vive aqui em texto corrido, na ordem das seções. */}
      <div className="sr-only">
        <h2>Funerária Costa — Taquari, Tabaí e Nova Santa Rita/RS</h2>
        <p>
          {IDENTIDADE.titulo.join(" ")}. {IDENTIDADE.contra.join(" ")}
        </p>
        <p>{FRASE_MARCA}</p>
        {APRESENTACAO.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>{IDENTIDADE.bio}</p>
        <p>{ATENDIMENTO_24H}</p>
        <h2>Serviços</h2>
        <ul>
          {CUIDADOS.map((c) => (
            <li key={c.titulo}>
              {c.titulo} ({c.nota}): {c.texto}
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
          {IDENTIDADE.coroas} Coroas com flores naturais e fita personalizada
          de homenagem: {COROAS.map((c) => c.nome).join(", ")}.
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
            {u.telefone && (
              <>
                {" "}Telefone: <a href={u.telefoneHref}>{u.telefone}</a>.
              </>
            )}
          </p>
        ))}
        <h2>Contato</h2>
        <p>
          Ligue gratuitamente para o{" "}
          <a href={CONTATO.tel0800Href}>{CONTATO.tel0800}</a>, 24 horas por
          dia, todos os dias. Também atendemos por mensagem no{" "}
          <a href={CONTATO.whatsappHref}>WhatsApp {CONTATO.whatsappNumero}</a>{" "}
          — esse número não recebe ligações.
        </p>
      </div>

      <FunerariaExperience className={s.pagina}>
        {/* ---------------- Topo ---------------- */}
        <header data-topo className={s.topo}>
          <Link href="/funeraria" className={s.topoMarca}>
            <Marca className={s.marca} />
          </Link>
          <nav aria-label="Seções" className={s.topoNav}>
            {SECOES.map((x) => (
              <a key={x.id} href={`#${x.id}`}>
                {x.nome}
              </a>
            ))}
          </nav>
          <a href={CONTATO.tel0800Href} className={s.topoLigar}>
            <span className={s.pulso} aria-hidden="true" />
            <span className={s.topoLigar24}>24h</span>
            <span>{CONTATO.tel0800}</span>
          </a>
        </header>

        {/* ---------------- Hero: o post ---------------- */}
        <section id="inicio" className={s.hero} aria-labelledby="hero-titulo">
          <Pomba className={s.heroPomba} traco={3} desenha />

          <p className={s.heroLugar}>
            {UNIDADES.map((u, i) => (
              <span key={u.cidade}>
                {i > 0 && <i aria-hidden="true">·</i>}
                {u.cidade}
              </span>
            ))}
          </p>

          <h1 id="hero-titulo" className={s.heroTitulo}>
            {IDENTIDADE.titulo.map((l, i) => (
              <span key={l} className={s.mascara}>
                <span style={{ "--i": i }}>
                  {l}
                  {i === IDENTIDADE.titulo.length - 1 && (
                    <i className={s.ponto}>.</i>
                  )}
                </span>
              </span>
            ))}
          </h1>

          <figure className={s.heroFoto} data-hero-foto>
            <div data-hero-foto-img className={s.heroFotoImg}>
              <Image
                src="/funeraria/flores.webp"
                alt="Rosas brancas de uma ornamentação de flores naturais."
                fill
                priority
                sizes="(min-width: 1024px) 34vw, 70vw"
              />
            </div>
          </figure>

          <p className={s.heroContra} data-hero-contra>
            {IDENTIDADE.contra.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>

          <div className={s.heroAcoes}>
            <a href={CONTATO.tel0800Href} className={s.botaoTinta}>
              <span className={s.botaoRotulo}>Ligação gratuita · 24h</span>
              <span className={s.botaoNumero}>{CONTATO.tel0800}</span>
            </a>
            <a
              href={CONTATO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={s.botaoLinha}
            >
              <Whats className={s.icone} />
              <span>
                <span className={s.botaoRotulo}>WhatsApp · só mensagens</span>
                <span className={s.botaoNumero}>{CONTATO.whatsappNumero}</span>
              </span>
            </a>
          </div>
        </section>

        {/* ---------------- A Funerária ---------------- */}
        <section id="funeraria" className={s.sobre}>
          {/* Decorativa: as palavras começam apagadas e acendem com a rolagem. A
              frase inteira está na camada sr-only. */}
          <p className={s.sobreFrase} data-frase aria-hidden="true">
            {FRASE_MARCA.split(" ").map((p, i) => (
              <span key={i} data-palavra>
                {p}{" "}
              </span>
            ))}
          </p>

          <div className={s.sobreTexto}>
            <p className={s.ouroItalico} data-revela>
              {IDENTIDADE.bio}
            </p>
            {APRESENTACAO.map((p) => (
              <p key={p} data-revela>
                {p}
              </p>
            ))}
          </div>

          <ul className={s.sobreUnidades} data-revela>
            {UNIDADES.map((u) => (
              <li key={u.cidade}>
                <span className={s.etiqueta}>{u.tipo}</span>
                <strong>{u.cidade}</strong>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------------- Atendimento 24h: a placa ---------------- */}
        <section className={s.placa} aria-labelledby="placa-titulo">
          <div className={s.placaGrade}>
            <div>
              <p id="placa-titulo" className={s.placaRotulo}>
                <span className={s.pulso} aria-hidden="true" />
                Atendimento 24 horas
              </p>
              <a href={CONTATO.tel0800Href} className={s.placaNumero} data-revela>
                {CONTATO.tel0800}
              </a>
              <p className={s.placaTexto} data-revela>
                {ATENDIMENTO_24H} A ligação é gratuita.
              </p>
            </div>
            <a
              href={CONTATO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={s.placaWhats}
              data-revela
            >
              <Whats className={s.placaWhatsIcone} />
              <span className={s.placaWhatsNumero}>{CONTATO.whatsappNumero}</span>
              <span className={s.placaWhatsNota}>
                Só mensagens pelo WhatsApp — este número não recebe ligações.
              </span>
            </a>
          </div>
          <Marca className={s.placaMarca} />
        </section>

        {/* ---------------- Serviços: cada um vira um post ---------------- */}
        <section id="servicos" className={s.servicos}>
          <header className={s.cabeca}>
            <Titulo linhas={["Serviços"]} />
            <p className={s.contra} data-revela>
              Do primeiro ao último momento da despedida.
            </p>
          </header>

          <div className={s.servicosGrade}>
            <ol className={s.servicosLista}>
              {CUIDADOS.map((c, i) => (
                <li key={c.titulo} data-servico={i} className={s.servico}>
                  <span className={s.servicoN}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className={s.servicoTitulo}>{c.titulo}</h3>
                    <p className={s.servicoNota}>{c.nota}</p>
                    <p className={s.servicoTexto}>{c.texto}</p>
                  </div>
                  {c.foto && (
                    <div className={s.servicoFotoMovel} data-contain={c.contain || undefined}>
                      <Image src={c.foto} alt={c.alt} fill sizes="90vw" />
                    </div>
                  )}
                </li>
              ))}
            </ol>

            {/* O painel do desktop: um "post" por serviço, como no feed. */}
            <div className={s.feedTrilho} aria-hidden="true">
              <div className={s.feed}>
                {CUIDADOS.map((c, i) => (
                  <div
                    key={c.titulo}
                    className={s.post}
                    data-post={i}
                    data-ativo={i === 0 || undefined}
                  >
                    <Marca className={s.postMarca} />
                    {c.foto ? (
                      <div className={s.postFoto} data-contain={c.contain || undefined}>
                        <Image src={c.foto} alt="" fill sizes="32vw" />
                      </div>
                    ) : (
                      <Pomba className={s.postPomba} traco={6} />
                    )}
                    <p className={s.postTitulo}>
                      {c.titulo}
                      <i className={s.ponto}>.</i>
                    </p>
                    <p className={s.postNota}>{c.nota}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Estrutura ---------------- */}
        <section id="estrutura" className={s.estrutura}>
          <header className={s.cabeca}>
            <Titulo linhas={["Estrutura", "própria"]} />
          </header>

          <figure className={s.capela}>
            <div className={s.capelaFoto} data-capela>
              <div data-capela-img className={s.capelaImg}>
                <Image
                  src={memorialCosta.src}
                  alt={memorialCosta.alt}
                  fill
                  sizes="100vw"
                />
              </div>
            </div>
            <figcaption className={s.capelaLegenda} data-revela>
              <span className={s.etiqueta}>
                {memorialCosta.n} · {memorialCosta.tipo}
              </span>
              <strong className={s.capelaNome}>{memorialCosta.titulo}</strong>
              <span>{memorialCosta.texto}</span>
            </figcaption>
          </figure>

          <div className={s.estruturaCartoes} data-cartoes>
            {outrasEstruturas.map((e) => (
              <article key={e.n} className={s.cartao} data-cartao>
                <div
                  className={s.cartaoFoto}
                  data-contain={e.contain || undefined}
                  data-vazio={!e.src || undefined}
                >
                  {e.src ? (
                    <Image src={e.src} alt={e.alt} fill sizes="(min-width: 768px) 44vw, 90vw" />
                  ) : (
                    <Pomba className={s.cartaoPomba} traco={6} />
                  )}
                </div>
                <span className={s.etiqueta}>
                  {e.n} · {e.tipo}
                </span>
                <h3 className={s.cartaoTitulo}>{e.titulo}</h3>
                {e.texto && <p className={s.cartaoTexto}>{e.texto}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- Coroas ---------------- */}
        <section id="coroas" className={s.coroasSecao}>
          <header className={s.cabeca}>
            <Titulo linhas={["Coroas", "de flores"]} />
            <p className={`${s.contra} ${s.contraOuro}`} data-revela>
              {IDENTIDADE.coroas}
            </p>
          </header>
          <Coroas />
        </section>

        {/* ---------------- Memoriais: portas para outras páginas ---------------- */}
        <section className={s.memoriais} aria-label="Memorial da Paz e Memórias de 4 Patas">
          {MEMORIAIS.map((m) => (
            <Link key={m.marca} href={m.href} className={s.memorial} data-cartao>
              <span className={s.memorialCirculo}>
                {m.src ? (
                  <Image src={m.src} alt={m.alt} fill sizes="200px" />
                ) : (
                  <Pata className={s.memorialPata} />
                )}
              </span>
              <span className={s.etiqueta}>{m.tipo}</span>
              <strong className={s.memorialMarca}>{m.marca}</strong>
              <span className={s.memorialTexto}>{m.texto}</span>
              {m.frase && <em className={s.memorialFrase}>{m.frase}</em>}
              <span className={s.memorialCta}>
                {m.cta} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </section>

        {/* ---------------- Contato ---------------- */}
        <section id="contato" className={s.contato}>
          <header className={s.cabeca}>
            <Titulo linhas={["Estamos", "ao seu lado"]} />
            <p className={s.contra} data-revela>
              Em todos os momentos.
            </p>
          </header>

          <div className={s.contatoGrade}>
            <a href={CONTATO.tel0800Href} className={s.contatoCanal} data-cartao>
              <span className={s.etiqueta}>Ligação gratuita · 24 horas</span>
              <strong>{CONTATO.tel0800}</strong>
            </a>
            <a
              href={CONTATO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={s.contatoCanal}
              data-cartao
            >
              <span className={s.etiqueta}>WhatsApp · só mensagens</span>
              <strong>{CONTATO.whatsappNumero}</strong>
            </a>
            {/* Cartão com dois links (mapa e telefone), por isso não é um <a>
                inteiro: link dentro de link não existe. */}
            {UNIDADES.map((u) => (
              <div key={u.cidade} className={s.contatoUnidade} data-cartao>
                <span className={s.etiqueta}>
                  {u.tipo} · {u.cidade}
                </span>
                <strong>{u.endereco}</strong>
                {u.referencia && <span>{u.referencia}</span>}
                {u.telefone && (
                  <a href={u.telefoneHref} className={s.contatoTelefone}>
                    {u.telefone}
                  </a>
                )}
                <a
                  href={u.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.contatoMapa}
                >
                  Abrir no mapa <span aria-hidden="true">↗</span>
                </a>
              </div>
            ))}
          </div>

          <footer className={s.rodape}>
            <Marca className={s.rodapeMarca} />
            <GrupoCostaFooter atual="/funeraria" />
          </footer>
        </section>

        {/* Barra do celular: ligar e escrever sempre à mão depois do hero. */}
        <div className={s.barra} data-barra aria-label="Atalhos de contato">
          <a href={CONTATO.tel0800Href} className={s.barraLigar}>
            Ligar · {CONTATO.tel0800}
          </a>
          <a
            href={CONTATO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={s.barraWhats}
            aria-label={`WhatsApp ${CONTATO.whatsappNumero}, só mensagens`}
          >
            <Whats className={s.icone} />
          </a>
        </div>
      </FunerariaExperience>
    </>
  );
}
