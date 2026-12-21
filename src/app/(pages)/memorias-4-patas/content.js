// Conteúdo do Memórias de 4 Patas.
//
// FONTE, e só ela: o material de divulgação do Memórias de 4 Patas, como já
// estava no content.js da Funerária ("O serviço de cremação pet da Funerária
// Costa. Todo o amor e cuidado que o seu Pet merece — cuidamos de todos os
// detalhes para que as lembranças do seu companheiro sejam eternizadas." e a
// frase "Porque o amor não tem fim, ele se transforma em memória.").
//
// É uma página curta de propósito. NÃO acrescente preço, prazo, tipo de
// cremação (individual/coletiva), retirada em casa, urnas ou certificado —
// nada disso está na fonte. Se parecer que falta, pergunte.
import {
  whatsappLink,
  WHATSAPP_MESSAGES,
  WHATSAPP_FUNERARIA,
} from "@/lib/whatsapp";

/**
 * Contato: o WhatsApp da Funerária, confirmado para as duas frentes. Só
 * mensagem — nunca em `tel:`.
 */
export const CONTATO = {
  whatsappNumero: "(51) 98121-1131",
  whatsapp: WHATSAPP_FUNERARIA,
  whatsappHref: whatsappLink(
    WHATSAPP_MESSAGES.memorias4patas,
    WHATSAPP_FUNERARIA
  ),
};

export const MARCA = "Memórias de 4 Patas";
export const DESCRITIVO = "O serviço de cremação pet da Funerária Costa.";
export const FRASE =
  "Porque o amor não tem fim, ele se transforma em memória.";
export const TEXTO =
  "Todo o amor e cuidado que o seu Pet merece — cuidamos de todos os detalhes para que as lembranças do seu companheiro sejam eternizadas.";

/**
 * Fotos das urnas pet (`/funeraria/pet-cachorro.webp`, `pet-gato.webp`).
 * Estão otimizadas no projeto, mas o cliente AINDA NÃO APROVOU foto para esta
 * página. Mude para `true` só depois da aprovação.
 */
export const FOTOS_APROVADAS = false;
export const FOTOS = [
  { src: "/funeraria/pet-cachorro.webp", alt: "Urna pet em forma de cachorro, em cerâmica." },
  { src: "/funeraria/pet-gato.webp", alt: "Urna pet em forma de gato, em cerâmica." },
];

/**
 * Mensagem com o nome do bicho, se a pessoa escrever. Sem nome, cai na
 * mensagem padrão da rota.
 */
export function mensagemPet(nome) {
  const n = nome.trim();
  if (!n) return WHATSAPP_MESSAGES.memorias4patas;
  return `Olá! Vim pelo site e gostaria de informações sobre o Memórias de 4 Patas. Meu companheiro se chamava ${n}.`;
}
