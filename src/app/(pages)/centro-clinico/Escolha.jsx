"use client";

import { createContext, useContext, useState } from "react";

/**
 * Profissional escolhido, compartilhado entre o corpo clínico (tocar num
 * médico) e o pedido (a consulta já vem marcada). Um provider pequeno em
 * volta só dessas duas seções: o resto da página é HTML do servidor e não
 * hidrata.
 */
const Contexto = createContext({ escolhido: null, escolher: () => {} });

export function EscolhaProvider({ children }) {
  const [escolhido, escolher] = useState(null);
  return (
    <Contexto.Provider value={{ escolhido, escolher }}>{children}</Contexto.Provider>
  );
}

export function useEscolha() {
  return useContext(Contexto);
}
