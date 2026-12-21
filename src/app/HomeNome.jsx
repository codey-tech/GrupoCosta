import { Marca } from "./(pages)/funeraria/Marca";
import Monograma from "./(pages)/memorial/Monograma";
import s from "./home.module.css";

/** Pegada do Memórias de 4 Patas. */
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
 * O nome de cada unidade, desenhado como a página dela o desenha.
 *
 * A home promete a página: quem passa o ponteiro em "FUNERÁRIA COSTA" já vê
 * o lockup da fachada; em "MEMORIAL DA PAZ", o monograma e a caixa-alta
 * espaçada do logotipo. Se a página de uma unidade mudar de identidade, mude
 * aqui também.
 *
 * Só desenho: o nome acessível vem do `aria-label` do link.
 */
export default function HomeNome({ id }) {
  switch (id) {
    case "plano":
      return (
        <span className={`${s.nome} ${s.nPlano}`}>
          <b>Plano</b> <i>Costa</i>
        </span>
      );
    case "centro-clinico":
      return (
        <span className={`${s.nome} ${s.nClinica}`}>
          Centro <i>Clínico</i> Costa
        </span>
      );
    case "ambulancias":
      return <span className={`${s.nome} ${s.nAmb}`}>Costa Ambulâncias</span>;
    case "funeraria":
      return (
        <span className={`${s.nome} ${s.nFuneraria}`}>
          <Marca />
        </span>
      );
    case "memorias-4-patas":
      return (
        <span className={`${s.nome} ${s.nPatas}`}>
          <Pata className={s.pata} />
          Memórias de 4 Patas
        </span>
      );
    case "memorial":
      return (
        <span className={`${s.nome} ${s.nMemorial}`}>
          <Monograma className={s.mono} />
          Memorial da Paz
        </span>
      );
    default:
      return null;
  }
}
