"use client";

import { createContext, useCallback, useContext, useState } from "react";
import AdesaoModal from "./AdesaoModal";
import { PLANOS } from "./content";

/**
 * Estado compartilhado das ilhas de venda: o plano que o "Monte sua família"
 * indicou (os cartões destacam ele) e a abertura do modal de adesão, que
 * pode vir de um cartão ou do simulador já com os dependentes contados.
 *
 * Fica em volta só das seções que precisam; o resto da página é HTML do
 * servidor e não hidrata.
 */
const Contexto = createContext(null);

export function AdesaoProvider({ children }) {
  const [indicado, setIndicado] = useState(null);
  const [modal, setModal] = useState({
    aberto: false,
    planoId: null,
    deps: 0,
    chave: 0,
  });

  const abrir = useCallback((planoId, deps = 0) => {
    setModal((m) => ({ aberto: true, planoId, deps, chave: m.chave + 1 }));
  }, []);
  const fechar = useCallback(
    () => setModal((m) => ({ ...m, aberto: false })),
    [],
  );

  const plano = PLANOS.find((p) => p.id === modal.planoId) || null;

  return (
    <Contexto.Provider value={{ indicado, setIndicado, abrir }}>
      {children}
      <AdesaoModal
        key={modal.chave}
        plano={plano}
        aberto={modal.aberto}
        aoFechar={fechar}
        dependentesIniciais={modal.deps}
      />
    </Contexto.Provider>
  );
}

export function useAdesao() {
  return useContext(Contexto);
}
