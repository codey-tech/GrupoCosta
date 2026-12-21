/**
 * Estado compartilhado entre a casca animada (CentroClinicoExperience) e as
 * ilhas interativas da página, sem passar por React.
 *
 * `abertura` (0..1): quanto a parede vazada do hero já abriu. Escrito pelo
 * ScrollTrigger a cada quadro e lido pelo canvas da ParedeVazada — por isso
 * é um objeto mutável, não estado: estado renderizaria a cada quadro.
 *
 * Só é escrito no navegador; no servidor fica sempre 0.
 */
export const abertura = { current: 0 };
