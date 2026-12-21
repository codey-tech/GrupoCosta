import Image from "next/image";
import s from "./clinica.module.css";

/**
 * Sobre — as lamelas.
 *
 * A parte de baixo da parede da recepção é feita de ripas verticais. Aqui o
 * papel creme com o nome vazado é cortado nessas ripas, e a rolagem gira cada
 * uma no próprio eixo, em cascata, como uma persiana: o nome se desmancha em
 * perspectiva e a foto da parede aparece por trás.
 *
 * Cada lamela carrega uma cópia do SVG inteiro, deslocada para mostrar só a
 * sua fatia — assim o nome atravessa as lamelas sem emenda. As máscaras
 * precisam de id único por lamela.
 *
 * Componente de servidor: a animação é do pai (`[data-lamela]`,
 * `[data-sombra]`).
 */
export const N_LAMELAS = 12;

export default function Lamelas({ foto }) {
  return (
    <>
      <div data-sobre-foto className={s.sobreFoto}>
        <Image src={foto.src} alt={foto.alt} fill sizes="100vw" />
      </div>
      <div className={s.lamelas} aria-hidden="true">
        {Array.from({ length: N_LAMELAS }, (_, i) => (
          <div
            key={i}
            data-lamela
            className={s.lamela}
            style={{
              left: `${(i * 100) / N_LAMELAS}%`,
              width: `calc(${100 / N_LAMELAS}% + 1px)`,
            }}
          >
            <svg
              className={s.lamelaSvg}
              style={{ left: `${-i * 100}%`, width: `${N_LAMELAS * 100}%` }}
            >
              <defs>
                <mask id={`cc-nome-${i}`}>
                  <rect width="100%" height="100%" fill="white" />
                  <g fill="black">
                    {/* Desktop: três linhas. Celular: quatro, mais estreitas. */}
                    <text x="50%" y="34%" textAnchor="middle" className={`${s.nomeLeve} ${s.soLargo}`}>
                      Sobre o
                    </text>
                    <text x="50%" y="56%" textAnchor="middle" className={`${s.nomeForte} ${s.soLargo}`}>
                      Centro Clínico
                    </text>
                    <text x="50%" y="78%" textAnchor="middle" className={`${s.nomeForte} ${s.soLargo}`}>
                      Costa
                    </text>
                    <text x="50%" y="26%" textAnchor="middle" className={`${s.nomeLeve} ${s.soEstreito}`}>
                      Sobre o
                    </text>
                    <text x="50%" y="44%" textAnchor="middle" className={`${s.nomeForte} ${s.soEstreito}`}>
                      Centro
                    </text>
                    <text x="50%" y="61%" textAnchor="middle" className={`${s.nomeForte} ${s.soEstreito}`}>
                      Clínico
                    </text>
                    <text x="50%" y="78%" textAnchor="middle" className={`${s.nomeForte} ${s.soEstreito}`}>
                      Costa
                    </text>
                  </g>
                </mask>
              </defs>
              <rect width="100%" height="100%" fill="#fdf9ee" mask={`url(#cc-nome-${i})`} />
            </svg>
            <span data-sombra className={s.lamelaSombra} />
          </div>
        ))}
      </div>
    </>
  );
}
