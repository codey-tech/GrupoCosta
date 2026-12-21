import s from "./plano.module.css";

/**
 * Os três destaques do Esmeralda lado a lado: número grande, rótulo curto,
 * e a nota da ambulância embaixo. Sem "use client": serve tanto ao hero
 * (servidor) quanto ao simulador (cliente).
 */
export default function Destaques({ argumento, escuro = false }) {
  return (
    <div className={s.destaques} data-escuro={escuro || undefined}>
      <dl>
        {argumento.destaques.map((d) => (
          <div key={d.rotulo}>
            <dt>{d.valor}</dt>
            <dd>{d.rotulo}</dd>
          </div>
        ))}
      </dl>
      <p>{argumento.nota}</p>
    </div>
  );
}
