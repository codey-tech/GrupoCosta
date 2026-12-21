"use client";

import { useAdesao } from "./Adesao";

/** Botão que abre a adesão de um plano. Ilha mínima, para o HTML em volta
 * continuar sendo do servidor. */
export default function BotaoAdesao({ planoId, className, children }) {
  const { abrir } = useAdesao();
  return (
    <button type="button" className={className} onClick={() => abrir(planoId)}>
      {children}
    </button>
  );
}
