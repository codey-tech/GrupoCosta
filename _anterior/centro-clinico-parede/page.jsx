import Image from "next/image";
import Link from "next/link";
import GrupoCostaFooter from "@/components/GrupoCostaFooter";
import CentroClinicoExperience from "./CentroClinicoExperience";
import ParedeVazada from "./ParedeVazada";
import Lamelas from "./Lamelas";
import CorpoClinico from "./CorpoClinico";
import Pedido from "./Pedido";
import { EscolhaProvider } from "./Escolha";
import {
  ABERTURA,
  AMBIENTES,
  CONTATO,
  ESTRUTURA,
  EXAMES,
  FOTOS,
  HISTORIA,
  MANIFESTO,
  PROFISSIONAIS,
} from "./content";
import s from "./clinica.module.css";

const NAV = [
  ["sobre", "Sobre"],
  ["estrutura", "Estrutura"],
  ["corpo-clinico", "Corpo clínico"],
];

/**
 * Centro Clínico Costa — "A recepção".
 *
 * A página é feita da arquitetura da própria clínica:
 *  · a parede vazada da recepção é o hero (ParedeVazada, canvas);
 *  · as ripas verticais da mesma parede são a persiana do "Sobre" (Lamelas);
 *  · a luz indireta das sancas é o fio aceso que separa as seções (.led).
 *
 * Este arquivo é componente de SERVIDOR: todo o HTML sai pronto e não
 * hidrata. A casca (CentroClinicoExperience) liga Lenis e GSAP por cima, e só
 * hidratam as ilhas com estado: a parede, o corpo clínico e o pedido.
 *
 * Metadados e JSON-LD ficam no layout.jsx desta rota.
 */
export default function CentroClinicoPage() {
  return (
    <>
      {/* Camada semântica: o "Sobre" fica atrás de uma persiana animada e
          parte do texto acende com a rolagem — aqui tudo está corrido. */}
      <div className="sr-only">
        <p>{MANIFESTO}</p>
        <h2>Sobre o Centro Clínico Costa</h2>
        {HISTORIA.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h2>Estrutura</h2>
        {ESTRUTURA.map((e) => (
          <p key={e.nome}>
            {e.n} {e.nome}: {e.texto}
          </p>
        ))}
        <p>Exames: {EXAMES.join(", ")}.</p>
        <h2>Corpo clínico</h2>
        <ul>
          {PROFISSIONAIS.map((p) => (
            <li key={p.nome}>
              {p.nome} — {p.especialidade}
            </li>
          ))}
        </ul>
        <h2>Agendamento</h2>
        <p>
          Atendemos na modalidade particular e pelo convênio Plano Costa.
          Agende pelo{" "}
          <a href={CONTATO.whatsappHref}>WhatsApp {CONTATO.whatsappNumero}</a>.
          Endereço: {CONTATO.endereco}, {CONTATO.cidade}.
        </p>
      </div>

      <CentroClinicoExperience className={s.raiz}>
        {/* ---- Topo ---- */}
        <header data-topo className={s.topo}>
          <Link href="/" aria-label="Grupo Costa — início">
            <Image
              src="/logos/centroclinico.svg"
              alt="Centro Clínico Costa"
              width={175}
              height={54}
              priority
              className={s.logo}
            />
          </Link>
          <nav aria-label="Seções" className={s.topoNav}>
            {NAV.map(([id, nome]) => (
              <a key={id} href={`#${id}`}>
                {nome}
              </a>
            ))}
          </nav>
          <a href="#pedido" className={s.topoBotao}>
            Agendar
          </a>
        </header>

        {/* ================= HERO: A PAREDE ================= */}
        <section data-hero-palco className={s.heroPalco}>
          <div className={s.heroGrude}>
            <div data-janela className={s.janela}>
              <div data-hero-foto className={s.heroFoto}>
                <Image
                  src={FOTOS.recepcao.src}
                  alt={FOTOS.recepcao.alt}
                  fill
                  priority
                  sizes="100vw"
                />
              </div>
              <ParedeVazada className={s.parede} />
            </div>

            <div data-hero-texto className={s.heroTexto}>
              <p className={s.selo}>{ABERTURA.selo}</p>
              <h1 className={s.heroTitulo}>
                <span className="sr-only">
                  Centro Clínico Costa — consultas e exames em Taquari/RS.{" "}
                </span>
                <span className={s.linha}>
                  <span className={s.leve}>{ABERTURA.titulo[0]}</span>
                </span>
                <span className={s.linha}>
                  <span className={s.forte}>{ABERTURA.titulo[1]}</span>
                </span>
              </h1>
              <div className={s.heroRodape}>
                <p>
                  Consultas e exames em Taquari. Atendemos na modalidade
                  particular e pelo convênio Plano Costa.
                </p>
                <a href="#pedido" className={s.botaoEscuro}>
                  Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MANIFESTO ================= */}
        <section className={s.manifestoSecao}>
          <span data-led className={s.led} aria-hidden="true" />
          <p data-manifesto className={s.manifesto} aria-hidden="true">
            {MANIFESTO.split(" ").map((palavra, i) => (
              <span key={i} data-palavra>
                {palavra}{" "}
              </span>
            ))}
          </p>
        </section>

        {/* ================= SOBRE: AS LAMELAS ================= */}
        <section id="sobre" className={s.sobre}>
          <div className={s.sobrePalco}>
            <Lamelas foto={FOTOS.parede} />
            <div data-historia className={s.historia}>
              <h2>Nossa história</h2>
              {HISTORIA.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className={s.integracao}>
                <span>Integração</span> Plano Costa
              </p>
            </div>
          </div>
        </section>

        {/* ================= ESTRUTURA ================= */}
        <section id="estrutura" className={s.estrutura}>
          <div data-galeria className={s.galeria}>
            <div data-trilho className={s.trilho}>
              <div className={s.galeriaIntro}>
                <p className={s.rotulo}>Nossa estrutura</p>
                <h2 data-titulo className={s.titulo}>
                  <span className={s.mascaraLinha}>
                    <span data-linha-titulo>Foco no paciente,</span>
                  </span>
                  <span className={s.mascaraLinha}>
                    <em data-linha-titulo>atendimento humanizado.</em>
                  </span>
                </h2>
                <dl className={s.numeros}>
                  {ESTRUTURA.map((e) => (
                    <div key={e.nome}>
                      <dt>
                        <strong>{e.n}</strong> {e.nome}
                      </dt>
                      <dd>{e.texto}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {AMBIENTES.map((a, i) => (
                <figure key={a.foto} data-ambiente className={s.ambiente}>
                  <div className={s.ambienteFoto}>
                    <Image
                      src={a.foto}
                      alt={a.alt}
                      fill
                      sizes="(min-width: 1024px) 34vw, 90vw"
                    />
                  </div>
                  <figcaption>
                    <span>{String(i + 1).padStart(2, "0")}</span> {a.legenda}
                  </figcaption>
                </figure>
              ))}
            </div>
            <span className={s.progresso} aria-hidden="true">
              <span data-progresso />
            </span>
          </div>

          <div data-exames className={s.exames}>
            <p className={s.rotulo}>Exames na sala técnica</p>
            <ol>
              {EXAMES.map((ex, i) => (
                <li key={ex} data-exame>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {ex}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <EscolhaProvider>
          {/* ================= CORPO CLÍNICO ================= */}
          <section id="corpo-clinico" className={s.secao}>
            <span data-led className={s.led} aria-hidden="true" />
            <p className={s.rotulo}>Especialistas em Taquari</p>
            <h2 data-titulo className={s.titulo}>
              <span className={s.mascaraLinha}>
                <span data-linha-titulo>Conheça quem faz parte</span>
              </span>
              <span className={s.mascaraLinha}>
                <em data-linha-titulo>do Centro Clínico.</em>
              </span>
            </h2>
            <CorpoClinico />
          </section>

          {/* ================= PEDIDO ================= */}
          <section id="pedido" className={`${s.secao} ${s.pedidoSecao}`}>
            <p className={s.rotulo}>Agende sua consulta</p>
            <h2 data-titulo className={s.titulo}>
              <span className={s.mascaraLinha}>
                <span data-linha-titulo>Monte o pedido,</span>
              </span>
              <span className={s.mascaraLinha}>
                <em data-linha-titulo>a gente responde no WhatsApp.</em>
              </span>
            </h2>
            <Pedido />
          </section>
        </EscolhaProvider>

        {/* ================= ONDE ================= */}
        <section className={`${s.secao} ${s.onde}`}>
          <div className={s.ondeFotos}>
            <div className={s.ondeFachada}>
              <div data-paralaxe className={s.paralaxe}>
                <Image
                  src={FOTOS.fachada.src}
                  alt={FOTOS.fachada.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </div>
            </div>
            <div data-revela className={s.ondePorta}>
              <Image
                src={FOTOS.porta.src}
                alt={FOTOS.porta.alt}
                fill
                sizes="(min-width: 1024px) 16vw, 40vw"
              />
            </div>
          </div>
          <div className={s.ondeTexto}>
            <p className={s.rotulo}>Onde estamos</p>
            <h2 data-titulo className={s.ondeEndereco}>
              <span className={s.mascaraLinha}>
                <span data-linha-titulo>{CONTATO.endereco}</span>
              </span>
            </h2>
            <p data-revela className={s.ondeCidade}>
              {CONTATO.cidade}
            </p>
            <div data-revela className={s.ondeAcoes}>
              <a
                href={CONTATO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={s.botaoEscuro}
              >
                Como chegar
              </a>
              <a
                href={CONTATO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={s.botaoLinha}
              >
                WhatsApp {CONTATO.whatsappNumero}
              </a>
            </div>
          </div>
        </section>

        <footer className={s.rodape}>
          <GrupoCostaFooter atual="/centro-clinico" />
        </footer>
      </CentroClinicoExperience>
    </>
  );
}
