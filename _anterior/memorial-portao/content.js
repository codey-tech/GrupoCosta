// Conteúdo do Memorial da Paz.
//
// FONTES, e só elas:
//  · Texto enviado pelo cliente (ago/2025): administração desde 2018, cemitério
//    ecumênico luterano em Taquari, "Memorial da Paz", local acolhedor para
//    honrar a memória dos entes queridos, situado na Rua da Paz.
//  · O logotipo oficial, de onde vieram o descritivo "Cemitério Ecumênico
//    Luterano" e a paleta (verde #15251b, dourado #b89860).
//  · `src/lib/schema.js`, que já trazia o endereço completo e a central.
//
// ESTA É A PÁGINA MAIS POBRE DE INFORMAÇÃO DO SITE, e é assim de propósito: é
// tudo o que foi confirmado. NÃO acrescente número de jazigos, ano de fundação
// do cemitério, área, capacidade, horário de visitação nem "estrutura
// completa". Nada disso existe em fonte alguma. Se parecer que falta, pergunte.

/**
 * Contato.
 *
 * O Memorial NÃO tem linha própria confirmada. Enquanto não tiver, atende pela
 * central do grupo e pelo 0800 de 24 horas. Não invente um número aqui, e não
 * reaproveite o (51) 98121-1131 da Funerária: aquele número é dela e só
 * responde por WhatsApp.
 */
export const CONTATO = {
  central: "(51) 2129-4040",
  centralHref: "tel:+555121294040",
  tel0800: "0800 000 4356",
  tel0800Href: "tel:08000004356",
  endereco: "Rua da Paz, 35",
  cidade: "Taquari — RS",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Rua+da+Paz,+35,+Taquari+RS",
};

export const ABERTURA = {
  marca: "Memorial da Paz",
  descritivo: "Cemitério Ecumênico Luterano",
  local: "Taquari — RS",
  // A frase do cliente, inteira. Não corte: "honrar as memórias" é o que ela
  // diz, e é diferente de "guardar" ou de "visitar".
  frase: "Um local acolhedor, onde podemos honrar as memórias dos entes queridos.",
};

/**
 * Os blocos depois do portão. São três porque são três os fatos confirmados:
 * a administração, o lugar e o endereço.
 */
export const ESTACOES = [
  {
    id: "administracao",
    n: "01",
    rotulo: "A administração",
    titulo: "Desde 2018.",
    texto:
      "Desde o ano de 2018, o Grupo Costa administra o Cemitério Ecumênico Luterano em Taquari, transformando o espaço em Memorial da Paz.",
    foto: "/memorial/portao.webp",
    alt: "Portão do Memorial da Paz ao fim de uma alameda de palmeiras.",
  },
  {
    id: "lugar",
    n: "02",
    rotulo: "O lugar",
    titulo: "Um local acolhedor.",
    texto:
      "Um local acolhedor, onde podemos honrar as memórias dos entes queridos.",
    foto: "/memorial/columbario.webp",
    alt: "Muro de nichos do Memorial da Paz, com flores e vegetação ao redor.",
  },
];

export const ONDE = {
  rotulo: "Onde fica",
  titulo: "Rua da Paz.",
  texto: "Situado na Rua da Paz, em Taquari, no Rio Grande do Sul.",
  foto: "/memorial/portao-retrato.webp",
  alt: "Alameda de palmeiras que leva ao portão do Memorial da Paz.",
};

/**
 * Geometria do portão na foto `portao.webp` (2000×1125), em px da imagem.
 * A abertura vai da folha aberta (x≈758) ao pilar da direita (x≈1024), do
 * arco de ferro (y≈597) ao chão (y≈915). A animação de entrada inteira é
 * calculada a partir destes números: se a foto mudar, meça de novo.
 */
export const PORTAO = {
  foto: "/memorial/portao.webp",
  largura: 2000,
  altura: 1125,
  abertura: { x: 758, y: 597, w: 266, h: 318 },
  // object-position da foto: centrado na abertura, para o portão continuar
  // na tela em celular em pé.
  foco: { x: 0.445, y: 0.672 },
  alt: "Alameda de palmeiras com troncos caiados levando ao portão aberto do Memorial da Paz.",
};
