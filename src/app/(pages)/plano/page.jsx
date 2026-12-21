import Link from "next/link";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import MapaFacade from "@/components/MapaFacade";
import PlanoExperience from "./PlanoExperience";
import { AdesaoProvider } from "./Adesao";
import Familia from "./Familia";
import Planos from "./Planos";
import BotaoAdesao from "./BotaoAdesao";
import Destaques from "./Destaques";
import RedeCategorias from "./RedeCategorias";
import Mapa from "./Mapa";
import {
  BENEFICIOS,
  CONTATO,
  ENDERECO,
  FAQS,
  PLANOS,
  REDE_CATEGORIAS,
  REDE_CIDADES,
  REDES,
  SECOES,
  TAXA_ADESAO,
  TEXTOS,
  argumentoFoco,
} from "./content";
import s from "./plano.module.css";

/**
 * Plano Costa — "Família".
 *
 * A única página do site que vende. Clara e quente: a luz dourada do vídeo
 * da família vira o brilho da página, o roxo da marca marca o que importa
 * (preço, plano, ação). Um bloco escuro só, na rede, onde o mapa acende.
 *
 * O que vende, em ordem: o que o plano dá (benefícios) → onde ele vale
 * (rede, com o mapa) → qual plano serve para a sua família (simulador) → os
 * três planos lado a lado → dúvidas → contato.
 *
 * Componente de SERVIDOR: todo o HTML sai pronto. A casca liga Lenis e GSAP;
 * hidratam só o simulador, os planos, as abas da rede e o modal de adesão.
 * Metadados e JSON-LD no layout.jsx.
 */
// O hero vende o Esmeralda — o plano que a empresa quer vender (PLANO_FOCO).
const foco = argumentoFoco();

function Titulo({ linhas, destaque, className = "", como: Tag = "h2" }) {
  return (
    <Tag data-titulo className={`${s.titulo} ${className}`}>
      {linhas.map((l) => (
        <span key={l} className={s.mascara}>
          <span data-linha>{l}</span>
        </span>
      ))}
      {destaque && (
        <span className={s.mascara}>
          <em data-linha>{destaque}</em>
        </span>
      )}
    </Tag>
  );
}

export default function PlanoPage() {
  return (
    <>
      {/* Camada semântica: o mesmo conteúdo em texto corrido. */}
      <div className="sr-only">
        <h2>Benefícios</h2>
        {BENEFICIOS.map((b) => (
          <div key={b.titulo}>
            <h3>{b.titulo}</h3>
            <ul>
              {b.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <h2>Rede de convênios</h2>
        <p>Área de abrangência: {REDE_CIDADES.join(", ")}.</p>
        {REDE_CATEGORIAS.map((cat) => (
          <div key={cat.id}>
            <h3>{cat.titulo}</h3>
            <p>{cat.resumo}</p>
            <ul>
              {cat.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <h2>Planos familiares</h2>
        <p>
          Taxa de adesão de {TAXA_ADESAO.valor} + proporcional ao mês na
          abertura.
        </p>
        {PLANOS.map((p) => (
          <div key={p.id}>
            <h3>
              Plano {p.nome} — R$ {p.preco} por mês
            </h3>
            <p>{p.resumo}</p>
            <ul>
              <li>
                {p.comparaveis.pessoas} pessoas — {p.comparaveis.pessoasDetalhe}
              </li>
              <li>
                {p.comparaveis.rede} — {p.comparaveis.redeDetalhe}
              </li>
              <li>
                {p.comparaveis.ambulancia} — {p.comparaveis.ambulanciaDetalhe}
              </li>
              <li>Auxílio funeral: {p.comparaveis.funeral}</li>
            </ul>
          </div>
        ))}
      </div>

      <PlanoExperience className={s.raiz}>
        <AdesaoProvider>
          {/* ---- Topo ---- */}
          <header data-topo className={s.topo}>
            <Link
              href="/"
              className={s.marca}
              aria-label="Grupo Costa — início"
            >
              Plano<span>Costa</span>
            </Link>
            <nav aria-label="Seções" className={s.nav}>
              {SECOES.map((sec) => (
                <a key={sec.id} href={`#${sec.id}`}>
                  {sec.nome}
                </a>
              ))}
            </nav>
            <a href={CONTATO.centralHref} className={s.topoCentral}>
              <span>Central</span> {CONTATO.central}
            </a>
          </header>

          {/* ================= HERO ================= */}
          <section className={s.hero}>
            <div className={s.heroLuz} aria-hidden="true" />
            <div className={s.heroTexto}>
              <h1 className={s.heroTitulo}>
                <span className="sr-only">
                  Plano Costa — assistência familiar em Taquari/RS.{" "}
                </span>
                {TEXTOS.heroTitulo.map((l) => (
                  <span key={l} className={s.mascara}>
                    <span className={s.sobe}>{l}</span>
                  </span>
                ))}
                <span className={s.mascara}>
                  <em className={s.sobe}>{TEXTOS.heroDestaque}</em>
                </span>
              </h1>
              <div className={s.heroLado}>
                <p className={s.heroResumo}>{TEXTOS.heroResumo}</p>
                {/* O destaque é o Esmeralda, não o menor preço: é o plano que
                  a empresa quer vender, inclusive para quem usa sozinho. */}
                <div className={s.foco}>
                  <p className={s.focoTopo}>
                    <span className={s.seloPlano}>Mais escolhido</span>
                    <span className={s.focoNome}>
                      Plano <em>{foco.plano.nome}</em>
                    </span>
                  </p>
                  <p className={s.focoPreco}>
                    <small>R$</small>
                    {foco.plano.preco}
                    <small>/mês</small>
                  </p>
                  <Destaques argumento={foco} />
                </div>
                <div className={s.heroAcoes}>
                  <BotaoAdesao planoId={foco.plano.id} className={s.botaoRoxo}>
                    Quero o {foco.plano.nome}
                  </BotaoAdesao>
                  <a href="#planos" className={s.botaoLinha}>
                    Comparar planos
                  </a>
                </div>
              </div>
            </div>

            <div data-faixa className={s.faixa}>
              <div data-faixa-video className={s.faixaVideo}>
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="/plano/familia-poster.webp"
                  aria-hidden="true"
                >
                  <source src="/plano/familia.mp4" type="video/mp4" />
                </video>
              </div>
              <a href={CONTATO.emergenciaHref} className={s.emergencia}>
                <span className={s.pulso} aria-hidden="true" />
                <span>
                  <small>Emergência 24h</small>
                  {CONTATO.emergencia}
                </span>
              </a>
            </div>
          </section>

          {/* ================= BENEFÍCIOS ================= */}
          <section id="beneficios" className={s.secao}>
            <div className={s.beneficios}>
              <div className={s.beneficiosLado}>
                <p className={s.rotulo}>Benefícios</p>
                <Titulo
                  linhas={[TEXTOS.beneficiosTitulo[0]]}
                  destaque={`${TEXTOS.beneficiosTitulo[1].toLowerCase()}.`}
                />
              </div>
              <div className={s.grupos}>
                {BENEFICIOS.map((b, i) => (
                  <article key={b.titulo} data-grupo className={s.grupo}>
                    <span className={s.grupoN}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{b.titulo}</h3>
                    <ul>
                      {b.itens.map((item) => (
                        <li key={item} data-item>
                          <span aria-hidden="true">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ================= REDE (o bloco escuro) ================= */}
          <section id="rede" className={s.rede}>
            <div className={s.redeCabeca}>
              <p className={s.rotuloClaro}>{TEXTOS.redeRotulo}</p>
              <Titulo
                linhas={[TEXTOS.redeTitulo]}
                destaque={TEXTOS.redeDestaque}
                className={s.tituloClaro}
              />
              <p data-revela className={s.redeResumo}>
                {TEXTOS.redeResumo}
              </p>
            </div>
            <div className={s.redeCorpo}>
              <div data-mapa className={s.mapaCaixa}>
                <Mapa />
                <p className={s.mapaLegenda}>Área de abrangência</p>
              </div>
              <RedeCategorias />
            </div>
          </section>

          {/* ================= MONTE SUA FAMÍLIA ================= */}
          <section id="familia" className={`${s.secao} ${s.familiaSecao}`}>
            <p className={s.rotulo}>Monte sua família</p>
            <Titulo linhas={["Quem vai estar"]} destaque="no seu plano?" />
            <Familia />
          </section>

          {/* ================= PLANOS ================= */}
          <section id="planos" data-planos className={s.secao}>
            <p className={s.rotulo}>{TEXTOS.planosRotulo}</p>
            <Titulo
              linhas={[TEXTOS.planosTitulo]}
              destaque={TEXTOS.planosDestaque}
            />
            <Planos />
          </section>

          {/* ================= DÚVIDAS ================= */}
          <section id="faq" className={`${s.secao} ${s.faqSecao}`}>
            <div className={s.faqLado}>
              <p className={s.rotulo}>{TEXTOS.faqRotulo}</p>
              <Titulo
                linhas={[TEXTOS.faqTitulo]}
                destaque={TEXTOS.faqDestaque}
              />
              <p data-revela className={s.faqResumo}>
                {TEXTOS.faqResumo}
              </p>
            </div>
            {/* <details> nativo: abre e fecha sem JavaScript nenhum. */}
            <div className={s.faq}>
              {FAQS.map((f, i) => (
                <details key={f.p} className={s.pergunta} open={i === 0}>
                  <summary>
                    {f.p}
                    <span aria-hidden="true" />
                  </summary>
                  <p>{f.r}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ================= CONTATO ================= */}
          <section id="contato" className={`${s.secao} ${s.contato}`}>
            <div className={s.contatoTexto}>
              <p className={s.rotulo}>{TEXTOS.contatoRotulo}</p>
              <Titulo
                linhas={[TEXTOS.contatoTitulo]}
                destaque={TEXTOS.contatoDestaque}
              />
              <p data-revela className={s.contatoResumo}>
                {TEXTOS.contatoResumo}
              </p>
              <div className={s.canais}>
                <a
                  href={CONTATO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.canal}
                >
                  <small>Suporte & WhatsApp</small>
                  {CONTATO.central}
                </a>
                <a
                  href={CONTATO.emergenciaHref}
                  className={`${s.canal} ${s.canalEscuro}`}
                >
                  <small>Emergências 24h</small>
                  {CONTATO.emergencia}
                </a>
              </div>
              <p className={s.redes}>
                <a
                  href={REDES.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
                <a
                  href={REDES.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </p>
            </div>
            <div className={s.contatoMapa}>
              <div className={s.mapaFacade}>
                <MapaFacade
                  src={ENDERECO.mapaEmbed}
                  titulo="Mapa do Plano Costa em Taquari/RS"
                  endereco={`${ENDERECO.rua} — ${ENDERECO.bairro}`}
                  mapsHref={ENDERECO.mapsHref}
                />
              </div>
              <p className={s.endereco}>
                <small>Nosso endereço</small>
                {ENDERECO.rua}
                <span>{ENDERECO.bairro}</span>
              </p>
            </div>
          </section>

          <footer className={s.rodape}>
            <GrupoCostaFooter atual="/plano" />
          </footer>
        </AdesaoProvider>
      </PlanoExperience>
    </>
  );
}
